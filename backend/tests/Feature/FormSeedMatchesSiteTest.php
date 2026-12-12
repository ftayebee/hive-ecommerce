<?php

use App\Models\Form;
use Database\Seeders\FormSeeder;
use Illuminate\Support\Arr;

it('seeds forms identical to the site seed export', function () {
    $this->seed(FormSeeder::class);
    $site = json_decode(file_get_contents(base_path('../app/data/generated/site-export.json')), true);
    foreach (Form::all() as $f) {
        // The public export never carries notification routing (mirrors SiteExport).
        $public = Arr::except($f->published_data, ['notifyChannels', 'notifyEmails', 'autoReply']);
        expect(Arr::except($site['forms'][$f->key], ['version']))->toEqual($public);
        expect($site['forms'][$f->key])->not->toHaveKeys(['notifyChannels', 'notifyEmails', 'autoReply']);
    }
})->skip(fn () => ! file_exists(base_path('../app/data/generated/site-export.json')), 'site-export.json is created in Task 10');

it('gives every required seeded field a natural required message', function () {
    $forms = json_decode(file_get_contents(database_path('seeders/data/forms.json')), true);
    foreach ($forms as $key => $form) {
        foreach ($form['fields'] as $f) {
            if ($f['required']) {
                expect($f['requiredMessage'] ?? null)->toBeString()->toStartWith('Please', "$key.{$f['name']}");
            }
        }
    }
});
