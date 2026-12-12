<?php

use App\Models\Form;
use Database\Seeders\FormSeeder;
use Illuminate\Support\Arr;

it('seeds forms identical to the site seed export', function () {
    $this->seed(FormSeeder::class);
    $site = json_decode(file_get_contents(base_path('../app/data/generated/site-export.json')), true);
    foreach (Form::all() as $f) {
        expect(Arr::except($site['forms'][$f->key], ['version']))->toEqual($f->published_data);
    }
})->skip(fn () => ! file_exists(base_path('../app/data/generated/site-export.json')), 'site-export.json is created in Task 10');
