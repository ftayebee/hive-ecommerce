<?php

use App\Models\Form;
use App\Models\User;
use Database\Seeders\FormSeeder;

beforeEach(function () {
    config([
        'hive.export_token' => 'export-token-123',
        'hive.turnstile.site_key' => '0x4AAAAsitekey',
        'app.url' => 'https://api.hiveecommerce.com',
    ]);
    $this->seed(FormSeeder::class);
});

function exportWith(mixed $t, ?string $token): mixed
{
    $headers = $token === null ? [] : ['Authorization' => 'Bearer '.$token];

    return $t->getJson('/v1/export', $headers);
}

it('rejects the export without a token or with a wrong token', function () {
    exportWith($this, null)->assertUnauthorized();
    exportWith($this, 'wrong')->assertUnauthorized();
    exportWith($this, 'export-token-12')->assertUnauthorized();
});

it('is disabled when no export token is configured', function () {
    config(['hive.export_token' => '']);
    exportWith($this, '')->assertUnauthorized();
    $this->getJson('/v1/export', ['Authorization' => 'Bearer'])->assertUnauthorized();
});

it('exports settings and published forms only', function () {
    $form = Form::where('key', 'contact')->first();
    $form->saveDraft(array_merge($form->published_data, ['title' => 'Draft title must not leak']), User::factory()->create());

    $r = exportWith($this, 'export-token-123')->assertOk();

    expect($r->json('schema'))->toBe(1)
        ->and($r->json('generatedAt'))->toBeString()
        ->and($r->json('settings'))->toBe([
            'siteName' => 'Hive Ecommerce',
            'turnstileSiteKey' => '0x4AAAAsitekey',
            'apiBase' => 'https://api.hiveecommerce.com',
        ]);
    expect(array_keys($r->json('forms')))->toEqualCanonicalizing(['contact', 'service-inquiry', 'growth-audit']);
    expect($r->json('forms.contact.title'))->toBe($form->published_data['title'])
        ->and($r->getContent())->not->toContain('Draft title must not leak');
    foreach ($r->json('forms') as $config) {
        expect($config['version'])->toBe(1)->and($config['fields'])->toBeArray();
    }
});

it('omits never-published forms and internal notification settings', function () {
    $u = User::factory()->create();
    $f = Form::create(['key' => 'new-form', 'built_in' => false]);
    $f->saveDraft(array_merge(Form::where('key', 'contact')->first()->published_data, ['key' => 'new-form']), $u);
    $c = Form::where('key', 'contact')->first();
    $c->forceFill(['published_data' => array_merge($c->published_data, ['notifyEmails' => ['team@internal.example']])])->save();

    $r = exportWith($this, 'export-token-123')->assertOk();

    expect($r->json('forms'))->not->toHaveKey('new-form')
        ->and($r->getContent())->not->toContain('team@internal.example')
        ->and($r->json('forms.contact'))->not->toHaveKeys(['notifyEmails', 'notifyChannels', 'autoReply']);
});

it('lists forms with drafts', function () {
    $editor = User::factory()->create(['role' => 'editor', 'name' => 'Eddie']);
    $form = Form::where('key', 'contact')->first();
    $form->saveDraft(array_merge($form->published_data, ['title' => 'Draft T']), $editor);

    $r = $this->actingAs($editor)->getJson('/v1/drafts')->assertOk();

    expect($r->json())->toHaveCount(1);
    expect($r->json('0'))->toMatchArray(['type' => 'form', 'key' => 'contact', 'title' => 'Draft T', 'draftUpdatedBy' => 'Eddie'])
        ->and($r->json('0.draftUpdatedAt'))->toBeString();
});
