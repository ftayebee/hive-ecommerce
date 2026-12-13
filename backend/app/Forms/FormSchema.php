<?php

namespace App\Forms;

use Illuminate\Support\Facades\Validator;
use Illuminate\Validation\ValidationException;

class FormSchema
{
    public const RESERVED = ['website', 'elapsed', 'turnstile', 'page', 'form', 'version'];

    public const OPTION_TYPES = ['select', 'multiselect', 'radio'];

    public const TYPES = ['text', 'email', 'tel', 'url', 'textarea', 'select', 'multiselect', 'checkbox', 'radio'];

    /** Validate and normalise a form config. Throws ValidationException. */
    public static function validate(array $config): array
    {
        $stepCount = is_array($config['steps'] ?? null) ? count($config['steps']) : 0;

        $v = Validator::make($config, [
            'key' => ['required', 'string', 'regex:/^[a-z0-9][a-z0-9-]{0,59}$/'],
            'title' => ['required', 'string', 'max:120'],
            'submitLabel' => ['required', 'string', 'max:60'],
            'successMessage' => ['present', 'nullable', 'string', 'max:1000'],
            'redirect' => ['nullable', 'string', 'max:300', 'regex:#^/(?!/)[^\s:]*$#'],
            'steps' => ['required', 'array', 'min:1', 'max:10'],
            'steps.*.title' => ['required', 'string', 'max:120'],
            'steps.*.submitLabel' => ['nullable', 'string', 'max:60'],
            'fields' => ['present', 'array', 'max:40'],
            'fields.*.name' => ['required', 'string', 'regex:/^[a-zA-Z][a-zA-Z0-9_]{0,39}$/', 'distinct', 'not_in:'.implode(',', self::RESERVED)],
            'fields.*.type' => ['required', 'in:'.implode(',', self::TYPES)],
            'fields.*.label' => ['required', 'string', 'max:200'],
            'fields.*.placeholder' => ['nullable', 'string', 'max:200'],
            'fields.*.help' => ['nullable', 'string', 'max:1000'],
            'fields.*.required' => ['required', 'boolean'],
            'fields.*.visible' => ['required', 'boolean'],
            'fields.*.width' => ['required', 'in:full,half'],
            'fields.*.options' => ['nullable', 'array', 'min:1', 'max:50'],
            'fields.*.options.*' => ['required', 'string', 'max:120'],
            'fields.*.min' => ['nullable', 'integer', 'min:0', 'max:3000'],
            'fields.*.max' => ['nullable', 'integer', 'min:1', 'max:3000'],
            'fields.*.step' => ['required', 'integer', 'min:1', 'max:'.max(1, $stepCount)],
            'fields.*.autocomplete' => ['nullable', 'string', 'max:60'],
            'fields.*.requiredMessage' => ['nullable', 'string', 'max:200'],
            'notifyChannels' => ['present', 'array'],
            'notifyChannels.*' => ['integer'],
            'notifyEmails' => ['present', 'array', 'max:20'],
            'notifyEmails.*' => ['email', 'max:200'],
            'autoReply' => ['required', 'array'],
            'autoReply.enabled' => ['required', 'boolean'],
            'autoReply.subject' => ['present', 'nullable', 'string', 'max:200'],
            'autoReply.body' => ['present', 'nullable', 'string', 'max:5000'],
        ]);

        $v->after(function ($v) use ($config) {
            foreach ($config['fields'] ?? [] as $i => $f) {
                if (! is_array($f)) {
                    continue;
                }
                if (in_array($f['type'] ?? null, self::OPTION_TYPES, true) && empty($f['options'])) {
                    $v->errors()->add("fields.$i.options", 'Options are required for this field type.');
                }
                if (isset($f['min'], $f['max']) && $f['min'] > $f['max']) {
                    $v->errors()->add("fields.$i.min", 'Min cannot exceed max.');
                }
            }
        });

        if ($v->fails()) {
            throw new ValidationException($v);
        }

        return self::normalise($config, $stepCount);
    }

    /** The two locked fields for a brand-new form. */
    public static function lockedFields(int $stepCount = 1): array
    {
        return [
            ['name' => 'email', 'type' => 'email', 'label' => 'Email', 'required' => true, 'visible' => true, 'width' => 'full', 'step' => 1, 'locked' => true, 'autocomplete' => 'email'],
            ['name' => 'consent', 'type' => 'checkbox', 'label' => 'Consent', 'required' => true, 'visible' => true, 'width' => 'full', 'step' => max(1, $stepCount), 'locked' => true],
        ];
    }

    private static function normalise(array $config, int $stepCount): array
    {
        $fields = [];
        foreach ($config['fields'] as $f) {
            $out = [
                'name' => $f['name'],
                'type' => $f['type'],
                'label' => $f['label'],
            ];
            foreach (['placeholder', 'help'] as $k) {
                if (isset($f[$k]) && $f[$k] !== '') {
                    $out[$k] = $f[$k];
                }
            }
            $out += [
                'required' => (bool) $f['required'],
                'visible' => (bool) $f['visible'],
                'width' => $f['width'],
            ];
            if (in_array($f['type'], self::OPTION_TYPES, true)) {
                $out['options'] = array_values($f['options']);
            }
            foreach (['min', 'max'] as $k) {
                if (isset($f[$k])) {
                    $out[$k] = (int) $f[$k];
                }
            }
            $out['step'] = (int) $f['step'];
            foreach (['autocomplete', 'requiredMessage'] as $k) {
                if (isset($f[$k]) && $f[$k] !== '') {
                    $out[$k] = $f[$k];
                }
            }

            if ($f['name'] === 'email') {
                $out['type'] = 'email';
            } elseif ($f['name'] === 'consent') {
                $out['type'] = 'checkbox';
                unset($out['options']);
            }
            if (in_array($f['name'], ['email', 'consent'], true)) {
                $out['required'] = true;
                $out['visible'] = true;
                $out['locked'] = true;
            }
            $fields[$f['name']] = $out;
        }

        foreach (self::lockedFields($stepCount) as $locked) {
            $fields[$locked['name']] ??= $locked;
        }

        $out = [
            'key' => $config['key'],
            'title' => $config['title'],
            'submitLabel' => $config['submitLabel'],
            'successMessage' => (string) ($config['successMessage'] ?? ''),
        ];
        if (! empty($config['redirect'])) {
            $out['redirect'] = $config['redirect'];
        }
        $out['steps'] = array_map(function ($s) {
            $step = ['title' => $s['title']];
            if (! empty($s['submitLabel'])) {
                $step['submitLabel'] = $s['submitLabel'];
            }

            return $step;
        }, array_values($config['steps']));
        $out['fields'] = array_values($fields);
        $out['notifyChannels'] = array_map('intval', array_values($config['notifyChannels']));
        $out['notifyEmails'] = array_values($config['notifyEmails']);
        $out['autoReply'] = [
            'enabled' => (bool) $config['autoReply']['enabled'],
            'subject' => (string) ($config['autoReply']['subject'] ?? ''),
            'body' => (string) ($config['autoReply']['body'] ?? ''),
        ];

        return $out;
    }
}
