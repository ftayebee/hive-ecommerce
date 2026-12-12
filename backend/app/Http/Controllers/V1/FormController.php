<?php

namespace App\Http\Controllers\V1;

use App\Forms\FormSchema;
use App\Http\Controllers\Controller;
use App\Http\Resources\FormResource;
use App\Models\Deployment;
use App\Models\Form;
use App\Models\Revision;
use App\Publishing\PublishesSite;
use App\Support\Activity;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Validation\Rule;

class FormController extends Controller
{
    public function index(): JsonResponse
    {
        return response()->json(Form::query()->orderBy('key')->get()->map(fn (Form $f) => FormResource::summary($f))->all());
    }

    public function show(Form $form): FormResource
    {
        return new FormResource($form);
    }

    public function store(Request $request): JsonResponse
    {
        $data = $request->validate([
            'key' => ['required', 'string', 'regex:/^[a-z0-9][a-z0-9-]{0,59}$/', Rule::unique('forms', 'key')],
            'title' => ['required', 'string', 'max:120'],
        ]);

        $config = FormSchema::validate([
            'key' => $data['key'],
            'title' => $data['title'],
            'submitLabel' => 'Send',
            'successMessage' => 'Thanks. We will be in touch soon.',
            'steps' => [['title' => $data['title']]],
            'fields' => [],
            'notifyChannels' => [],
            'notifyEmails' => [],
            'autoReply' => ['enabled' => false, 'subject' => '', 'body' => ''],
        ]);

        $form = Form::create(['key' => $data['key'], 'built_in' => false]);
        $form->saveDraft($config, $request->user());
        Activity::log('form_created', $form, 'Created form '.$form->key, $request->user());

        return (new FormResource($form))->response()->setStatusCode(201);
    }

    public function saveDraft(Request $request, Form $form): FormResource
    {
        $request->validate(['config' => ['required', 'array']]);

        $input = array_merge($request->input('config'), ['key' => $form->key]);
        if (! $request->user()->isAdmin()) {
            // Notification channels are admin-only: an editor's save keeps the stored selection.
            $input['notifyChannels'] = array_values((array) ($form->editable()['notifyChannels'] ?? []));
        }
        $config = FormSchema::validate($input);
        $form->saveDraft($config, $request->user());

        return new FormResource($form->refresh());
    }

    public function publish(Request $request, Form $form): JsonResponse
    {
        if (! $form->hasDraft()) {
            return response()->json(['message' => 'There is no draft to publish.'], 422);
        }

        $form->publish($request->user());
        $deployment = app(PublishesSite::class)->request($request->user(), "Form {$form->key} published");

        $body = (new FormResource($form->refresh()))->resolve($request);
        $body['deployment'] = $deployment instanceof Deployment ? $deployment->toApiArray() : null;
        if ($deployment === null) {
            $body['message'] = 'Published. The site rebuild could not be queued; it will retry automatically.';
        }

        return response()->json($body);
    }

    public function discardDraft(Request $request, Form $form): FormResource
    {
        $form->discardDraft($request->user());

        return new FormResource($form);
    }

    public function restore(Request $request, Form $form, Revision $revision): FormResource
    {
        $form->restoreRevision($revision, $request->user());

        return new FormResource($form);
    }

    public function destroy(Request $request, Form $form): JsonResponse
    {
        if ($form->built_in) {
            return response()->json(['message' => 'Built-in forms cannot be deleted.'], 422);
        }

        $form->revisions()->delete();
        $form->delete();
        Activity::log('form_deleted', null, 'Deleted form '.$form->key, $request->user());

        return response()->json(['ok' => true]);
    }
}
