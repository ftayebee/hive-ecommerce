<?php

namespace App\Publishing;

use App\Models\Form;
use stdClass;

/** The build-time export: published data only. */
class SiteExport
{
    /** Form config keys used only by the API (notification routing); never sent to the public site. */
    private const INTERNAL_FORM_KEYS = ['notifyChannels', 'notifyEmails', 'autoReply'];

    public static function build(): array
    {
        $forms = [];
        foreach (Form::whereNotNull('published_data')->orderBy('key')->get() as $form) {
            $config = (array) $form->published_data;
            foreach (self::INTERNAL_FORM_KEYS as $k) {
                unset($config[$k]);
            }
            $forms[$form->key] = array_merge($config, ['version' => (int) $form->published_version]);
        }

        return [
            'schema' => 1,
            'generatedAt' => now()->toIso8601String(),
            'settings' => [
                'siteName' => 'Hive Ecommerce',
                'turnstileSiteKey' => (string) config('hive.turnstile.site_key'),
                'apiBase' => rtrim((string) config('app.url'), '/'),
            ],
            'forms' => $forms ?: new stdClass,
        ];
    }
}
