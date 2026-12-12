<?php

namespace Database\Seeders;

use App\Forms\FormSchema;
use App\Models\Form;
use Illuminate\Database\Seeder;

class FormSeeder extends Seeder
{
    /** Seeds the three built-in forms as published v1 with no draft. Safe to re-run: existing forms are left alone. */
    public function run(): void
    {
        $forms = json_decode(file_get_contents(database_path('seeders/data/forms.json')), true, 512, JSON_THROW_ON_ERROR);

        foreach ($forms as $key => $config) {
            if (Form::where('key', $key)->exists()) {
                continue;
            }

            Form::create([
                'key' => $key,
                'built_in' => true,
                'published_data' => FormSchema::validate($config),
                'published_version' => 1,
                'published_at' => now(),
            ]);
        }
    }
}
