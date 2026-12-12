<?php

namespace App\Forms;

use Illuminate\Validation\Rule;

class SubmissionRules
{
    public const TEXT_TYPES = ['text', 'email', 'tel', 'url', 'textarea'];

    /** Fields that take part in a submission: the visible ones. */
    public static function activeFields(array $config): array
    {
        return array_values(array_filter($config['fields'] ?? [], fn ($f) => ($f['visible'] ?? true) !== false));
    }

    /** @return array{rules: array<string, array>, messages: array<string, string>} */
    public static function for(array $config): array
    {
        $rules = [];
        $messages = [];

        foreach (self::activeFields($config) as $f) {
            $name = $f['name'];
            $type = $f['type'];
            $label = mb_strtolower((string) ($f['label'] ?? $name));
            $required = (bool) ($f['required'] ?? false);
            $r = [];

            if ($type === 'checkbox') {
                $r[] = $required ? 'accepted' : 'boolean';
                $messages["$name.accepted"] = $f['requiredMessage'] ?? "Please confirm $label.";
                $messages["$name.boolean"] = "Please confirm $label.";
                $rules[$name] = $r;

                continue;
            }

            if ($required) {
                $r[] = 'required';
                $messages["$name.required"] = $f['requiredMessage'] ?? "Please enter your $label.";
            } else {
                $r[] = 'nullable';
            }

            if ($type === 'multiselect') {
                $r[] = 'array';
                $messages["$name.array"] = 'Please choose a valid option.';
                $rules[$name] = $r;
                $rules["$name.*"] = ['string', Rule::in($f['options'] ?? [])];
                $messages["$name.*.in"] = 'Please choose a valid option.';
                $messages["$name.*.string"] = 'Please choose a valid option.';

                continue;
            }

            if (in_array($type, ['select', 'radio'], true)) {
                $r[] = Rule::in($f['options'] ?? []);
                $messages["$name.in"] = 'Please choose a valid option.';
            } else {
                $r[] = 'string';
                $messages["$name.string"] = "Please enter your $label.";
            }

            if ($type === 'email') {
                $r[] = 'email';
                $messages["$name.email"] = 'Please enter a valid email address.';
            }
            if ($type === 'url') {
                $r[] = 'url';
                $messages["$name.url"] = 'Please enter a valid URL.';
            }
            if (isset($f['min'])) {
                $r[] = 'min:'.(int) $f['min'];
                $messages["$name.min"] = 'Please add a little more detail (at least '.(int) $f['min'].' characters).';
            }
            if (isset($f['max'])) {
                $r[] = 'max:'.(int) $f['max'];
                $messages["$name.max"] = 'Please keep this under '.(int) $f['max'].' characters.';
            }

            $rules[$name] = $r;
        }

        return ['rules' => $rules, 'messages' => $messages];
    }

    /** Strip control characters, trim and truncate (same as the old PHP handler). */
    public static function clean(mixed $v, int $max = 300): string
    {
        $s = is_scalar($v) ? (string) $v : '';
        $s = preg_replace('/[\x00-\x08\x0B\x0C\x0E-\x1F\x7F]/u', '', $s) ?? '';

        return mb_substr(trim($s), 0, $max);
    }

    /** Sanitise raw input down to the config's fields. Empty values become null. */
    public static function sanitise(array $config, array $input): array
    {
        $out = [];
        foreach (self::activeFields($config) as $f) {
            $name = $f['name'];
            $raw = $input[$name] ?? null;
            $type = $f['type'];

            if ($type === 'checkbox') {
                $out[$name] = in_array($raw, [true, 1, '1', 'true', 'on', 'yes'], true);
            } elseif ($type === 'multiselect') {
                $out[$name] = is_array($raw)
                    ? array_values(array_filter(array_map(fn ($x) => self::clean($x, 120), array_slice($raw, 0, 50)), fn ($x) => $x !== ''))
                    : null;
                if ($out[$name] === []) {
                    $out[$name] = null;
                }
            } else {
                $max = (int) ($f['max'] ?? ($type === 'textarea' ? 3000 : 300));
                $s = self::clean($raw, $max);
                $out[$name] = $s === '' ? null : $s;
            }
        }

        return $out;
    }
}
