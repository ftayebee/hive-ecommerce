<?php

namespace App\Http\Controllers\V1;

use App\Http\Controllers\Controller;
use App\Models\Form;
use App\Models\NotificationChannel;
use App\Notifications\Message;
use App\Support\Activity;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Validator;
use Illuminate\Validation\Rule;
use Throwable;

class NotificationChannelController extends Controller
{
    private const CONFIG_RULES = [
        'smtp' => [
            'host' => ['required', 'string', 'max:200'],
            'port' => ['required', 'integer', 'between:1,65535'],
            'encryption' => ['required', 'in:ssl,tls,none'],
            'username' => ['nullable', 'string', 'max:200'],
            'password' => ['nullable', 'string', 'max:500'],
            'from_address' => ['required', 'email', 'max:200'],
            'from_name' => ['nullable', 'string', 'max:120'],
            'to' => ['required', 'array', 'min:1', 'max:20'],
            'to.*' => ['email', 'max:200'],
        ],
        'slack' => ['webhook_url' => ['required', 'url:https', 'max:500']],
        'telegram' => [
            'bot_token' => ['required', 'string', 'max:200'],
            'chat_id' => ['required', 'string', 'max:100'],
        ],
        'webhook' => [
            'url' => ['required', 'url:http,https', 'max:500'],
            'secret' => ['nullable', 'string', 'max:500'],
        ],
    ];

    public function index(): JsonResponse
    {
        return response()->json(['data' => NotificationChannel::orderBy('id')->get()->map->toApiArray()->values()]);
    }

    public function store(Request $request): JsonResponse
    {
        $type = $request->input('type');
        abort_unless(is_string($type) && in_array($type, NotificationChannel::TYPES, true), 422, 'Unknown channel type.');

        $v = $this->validated($request, $type, (array) $request->input('config'), true);
        $channel = DB::transaction(function () use ($v, $type) {
            $channel = NotificationChannel::create([
                'type' => $type,
                'name' => $v['name'],
                'enabled' => $v['enabled'] ?? true,
                'config' => $v['config'],
                'events' => array_values($v['events'] ?? ['submission.created']),
                'forms' => isset($v['forms']) ? array_values($v['forms']) : null,
                'is_default_mailer' => false,
            ]);
            $this->applyDefaultMailer($channel, (bool) ($v['is_default_mailer'] ?? false));

            return $channel;
        });
        Activity::log('notification_channel_created', $channel, 'Created channel '.$channel->name);

        return response()->json(['data' => $channel->fresh()->toApiArray()], 201);
    }

    public function update(Request $request, NotificationChannel $channel): JsonResponse
    {
        $stored = (array) $channel->config;
        $incoming = (array) $request->input('config', []);
        foreach (NotificationChannel::SECRET_KEYS as $k) {
            // A masked value sent back unchanged keeps the stored secret.
            if (array_key_exists($k, $incoming) && isset($stored[$k])
                && is_string($incoming[$k]) && str_starts_with($incoming[$k], '••••')) {
                // Any masked-looking value is never a new secret: keep what is stored.
                unset($incoming[$k]);
            }
        }

        $v = $this->validated($request, $channel->type, array_merge($stored, $incoming), false);
        DB::transaction(function () use ($channel, $v, $request) {
            $channel->fill(array_intersect_key($v, array_flip(['name', 'enabled'])));
            $channel->config = $v['config'];
            if ($request->has('events')) {
                $channel->events = array_values($v['events']);
            }
            if ($request->has('forms')) {
                $channel->forms = isset($v['forms']) ? array_values($v['forms']) : null;
            }
            $channel->save();
            if ($request->has('is_default_mailer')) {
                $this->applyDefaultMailer($channel, (bool) $v['is_default_mailer']);
            }
        });
        Activity::log('notification_channel_updated', $channel, 'Updated channel '.$channel->name);

        return response()->json(['data' => $channel->fresh()->toApiArray()]);
    }

    public function destroy(NotificationChannel $channel): JsonResponse
    {
        Activity::log('notification_channel_deleted', $channel, 'Deleted channel '.$channel->name);
        DB::transaction(function () use ($channel) {
            // Forms that picked this channel must not keep a dangling id (it would silence their leads).
            foreach (Form::query()->lockForUpdate()->get() as $form) {
                $changes = [];
                foreach (['draft_data', 'published_data'] as $col) {
                    $data = $form->{$col};
                    if (! is_array($data) || ! isset($data['notifyChannels'])) {
                        continue;
                    }
                    $ids = array_map('intval', (array) $data['notifyChannels']);
                    $kept = array_values(array_filter($ids, fn (int $id) => $id !== (int) $channel->id));
                    if ($kept !== $ids) {
                        $data['notifyChannels'] = $kept;
                        $changes[$col] = $data;
                    }
                }
                if ($changes) {
                    $form->forceFill($changes)->save();
                }
            }
            $channel->delete();
        });

        return response()->json(['ok' => true]);
    }

    public function test(NotificationChannel $channel): JsonResponse
    {
        try {
            $channel->driver()->send(
                array_merge((array) $channel->config, ['_event' => 'test']),
                new Message('Hive test notification', ['Channel' => $channel->name, 'Sent' => now()->toDateTimeString()]),
            );
        } catch (Throwable $e) {
            return response()->json(['ok' => false, 'message' => $channel->redact($e->getMessage())], 422);
        }

        return response()->json(['ok' => true]);
    }

    private function validated(Request $request, string $type, array $config, bool $creating): array
    {
        if (isset($config['chat_id']) && is_int($config['chat_id'])) {
            $config['chat_id'] = (string) $config['chat_id'];
        }
        $presence = $creating ? 'required' : 'sometimes';
        $rules = [
            'name' => [$presence, 'string', 'max:120'],
            'enabled' => ['sometimes', 'boolean'],
            'events' => ['sometimes', 'array'],
            'events.*' => [Rule::in(NotificationChannel::EVENTS)],
            'forms' => ['sometimes', 'nullable', 'array'],
            'forms.*' => ['string', 'max:60'],
            'is_default_mailer' => ['sometimes', 'boolean'],
            'config' => ['required', 'array'],
        ];
        foreach (self::CONFIG_RULES[$type] as $k => $r) {
            $rules['config.'.$k] = $r;
        }

        $data = Validator::make(
            $request->only(['name', 'enabled', 'events', 'forms', 'is_default_mailer']) + ['config' => $config],
            $rules,
        )->validate();

        if (($data['is_default_mailer'] ?? false) && $type !== 'smtp') {
            abort(422, 'Only SMTP channels can be the default mailer.');
        }
        $data['config'] = array_intersect_key($data['config'], self::CONFIG_RULES[$type]);

        return $data;
    }

    private function applyDefaultMailer(NotificationChannel $channel, bool $default): void
    {
        if ($default) {
            NotificationChannel::where('id', '!=', $channel->id)->update(['is_default_mailer' => false]);
        }
        $channel->forceFill(['is_default_mailer' => $default])->save();
    }
}
