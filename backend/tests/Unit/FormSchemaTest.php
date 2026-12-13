<?php

use App\Forms\FormSchema;
use Illuminate\Validation\ValidationException;
use Tests\TestCase;

uses(TestCase::class);

function baseConfig(array $over = []): array
{
    return array_merge([
        'key' => 'demo',
        'title' => 'Demo',
        'submitLabel' => 'Send',
        'successMessage' => 'Thanks.',
        'steps' => [['title' => 'One']],
        'fields' => [
            ['name' => 'name', 'type' => 'text', 'label' => 'Name', 'required' => true, 'visible' => true, 'width' => 'full', 'step' => 1],
        ],
        'notifyChannels' => [],
        'notifyEmails' => [],
        'autoReply' => ['enabled' => false, 'subject' => '', 'body' => ''],
    ], $over);
}

function field(array $over = []): array
{
    return array_merge(['name' => 'x', 'type' => 'text', 'label' => 'X', 'required' => false, 'visible' => true, 'width' => 'full', 'step' => 1], $over);
}

it('forces email and consent locked/required/visible', function () {
    $out = FormSchema::validate(baseConfig());
    $byName = collect($out['fields'])->keyBy('name');

    expect($byName['email'])->toMatchArray(['type' => 'email', 'locked' => true, 'required' => true, 'visible' => true]);
    expect($byName['consent'])->toMatchArray(['type' => 'checkbox', 'locked' => true, 'required' => true, 'visible' => true]);

    $cfg = baseConfig(['fields' => [
        field(['name' => 'email', 'type' => 'text', 'required' => false, 'visible' => false]),
        field(['name' => 'consent', 'type' => 'checkbox', 'required' => false, 'visible' => false]),
    ]]);
    $out = FormSchema::validate($cfg);
    $byName = collect($out['fields'])->keyBy('name');
    expect($byName['email'])->toMatchArray(['type' => 'email', 'locked' => true, 'required' => true, 'visible' => true]);
    expect($byName['consent'])->toMatchArray(['locked' => true, 'required' => true, 'visible' => true]);
});

it('rejects reserved field names', function (string $name) {
    FormSchema::validate(baseConfig(['fields' => [field(['name' => $name])]]));
})->with(['website', 'elapsed', 'turnstile', 'page', 'form', 'version'])->throws(ValidationException::class);

it('rejects select without options', function () {
    FormSchema::validate(baseConfig(['fields' => [field(['name' => 'pick', 'type' => 'select'])]]));
})->throws(ValidationException::class);

it('rejects step beyond steps count', function () {
    FormSchema::validate(baseConfig(['fields' => [field(['step' => 2])]]));
})->throws(ValidationException::class);

it('rejects duplicate names', function () {
    FormSchema::validate(baseConfig(['fields' => [field(['name' => 'a']), field(['name' => 'a'])]]));
})->throws(ValidationException::class);

it('rejects invalid names, max over 3000 and more than 40 fields', function () {
    expect(fn () => FormSchema::validate(baseConfig(['fields' => [field(['name' => '1bad'])]])))->toThrow(ValidationException::class);
    expect(fn () => FormSchema::validate(baseConfig(['fields' => [field(['max' => 3001])]])))->toThrow(ValidationException::class);
    $many = array_map(fn ($i) => field(['name' => 'f'.$i]), range(1, 41));
    expect(fn () => FormSchema::validate(baseConfig(['fields' => $many])))->toThrow(ValidationException::class);
});

it('accepts only same-site redirect paths', function () {
    expect(FormSchema::validate(baseConfig(['redirect' => '/ok/']))['redirect'])->toBe('/ok/');
    foreach (['//evil.com', 'javascript:alert(1)', 'https://x.com', '/a b', '/x:y'] as $bad) {
        expect(fn () => FormSchema::validate(baseConfig(['redirect' => $bad])))->toThrow(ValidationException::class);
    }
});
