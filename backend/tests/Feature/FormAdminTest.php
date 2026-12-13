<?php

use App\Models\Form;
use App\Models\User;
use App\Publishing\PublishesSite;
use Database\Seeders\FormSeeder;
use Illuminate\Support\Facades\Http;

function formConfig(string $title = 'Contact'): array
{
    return [
        'key' => 'contact',
        'title' => $title,
        'submitLabel' => 'Send',
        'successMessage' => 'Thanks.',
        'steps' => [['title' => 'One']],
        'fields' => [
            ['name' => 'name', 'type' => 'text', 'label' => 'Name', 'required' => true, 'visible' => true, 'width' => 'full', 'step' => 1],
        ],
        'notifyChannels' => [],
        'notifyEmails' => [],
        'autoReply' => ['enabled' => false, 'subject' => '', 'body' => ''],
    ];
}

beforeEach(function () {
    // Form publish now goes through the real PublishService and dispatches to GitHub.
    config(['hive.github.token' => 'ghp_test']);
    Http::fake(['api.github.com/*' => Http::response(null, 204)]);
    $this->seed(FormSeeder::class);
    $this->editor = User::factory()->create(['role' => 'editor']);
});

it('saving a draft does not change published config', function () {
    $before = Form::where('key', 'contact')->first()->published_data;

    $this->actingAs($this->editor)->putJson('/v1/forms/contact/draft', ['config' => formConfig('Changed')])->assertOk();

    $form = Form::where('key', 'contact')->first();
    expect($form->published_data)->toEqual($before);
    expect($form->draft_data['title'])->toBe('Changed');
    expect($form->draft_data['fields'])->toHaveCount(3); // normalised: name + forced email + consent
});

it('publish moves draft to published and requests a site publish', function () {
    $fake = new class implements PublishesSite
    {
        public array $calls = [];

        public function request(?User $by, string $reason): ?object
        {
            $this->calls[] = [$by?->id, $reason];

            return null;
        }
    };
    app()->instance(PublishesSite::class, $fake);

    $this->actingAs($this->editor)->putJson('/v1/forms/contact/draft', ['config' => formConfig('Changed')])->assertOk();
    $this->actingAs($this->editor)->postJson('/v1/forms/contact/publish')->assertOk();

    $form = Form::where('key', 'contact')->first();
    expect($form->hasDraft())->toBeFalse();
    expect($form->published_data['title'])->toBe('Changed');
    expect($form->published_version)->toBe(2);
    expect($fake->calls)->toBe([[$this->editor->id, 'Form contact published']]);
});

it('editor can publish', function () {
    $this->actingAs($this->editor)->putJson('/v1/forms/contact/draft', ['config' => formConfig()])->assertOk();
    $this->actingAs($this->editor)->postJson('/v1/forms/contact/publish')->assertOk();
    expect(App\Models\Deployment::sole()->reason)->toBe('Form contact published');
    Http::assertSentCount(1);
});

it('cannot delete a built-in form', function () {
    $this->actingAs($this->editor)->deleteJson('/v1/forms/contact')->assertStatus(422);
    expect(Form::where('key', 'contact')->exists())->toBeTrue();
});

it('unauthenticated gets 401', function () {
    $this->getJson('/v1/forms')->assertStatus(401);
    $this->putJson('/v1/forms/contact/draft', ['config' => formConfig()])->assertStatus(401);
});

it('lists, shows, creates, discards, restores and deletes custom forms', function () {
    $this->actingAs($this->editor);

    $list = $this->getJson('/v1/forms')->assertOk()->json();
    expect(collect($list)->pluck('key')->all())->toEqualCanonicalizing(['contact', 'service-inquiry', 'growth-audit']);
    expect($list[0])->toHaveKeys(['key', 'title', 'builtIn', 'hasDraft', 'publishedAt', 'updatedBy']);

    $this->postJson('/v1/forms', ['key' => 'newsletter', 'title' => 'Newsletter'])->assertCreated();
    $this->postJson('/v1/forms', ['key' => 'newsletter', 'title' => 'Again'])->assertStatus(422);
    $this->postJson('/v1/forms', ['key' => 'Bad Key', 'title' => 'x'])->assertStatus(422);
    $show = $this->getJson('/v1/forms/newsletter')->assertOk()->json();
    expect($show['published'])->toBeNull();
    expect(collect($show['draft']['fields'])->pluck('name')->all())->toEqual(['email', 'consent']);

    $this->deleteJson('/v1/forms/contact/draft')->assertOk();
    $this->putJson('/v1/forms/contact/draft', ['config' => formConfig('V2')])->assertOk();
    $this->postJson('/v1/forms/contact/publish')->assertOk();
    $this->deleteJson('/v1/forms/contact/draft')->assertOk();

    $show = $this->getJson('/v1/forms/contact')->assertOk()->json();
    expect($show['revisions'])->toHaveCount(1);
    $this->postJson('/v1/forms/contact/revisions/'.$show['revisions'][0]['id'].'/restore')->assertOk();
    expect(Form::where('key', 'contact')->first()->draft_data['title'])->not->toBe('V2');

    $this->deleteJson('/v1/forms/newsletter')->assertOk();
    $this->getJson('/v1/forms/newsletter')->assertNotFound();
});

it('refuses to restore a revision belonging to another form', function () {
    $this->actingAs($this->editor);
    $this->putJson('/v1/forms/contact/draft', ['config' => formConfig('V2')])->assertOk();
    $this->postJson('/v1/forms/contact/publish')->assertOk();
    $rev = Form::where('key', 'contact')->first()->revisions()->first();

    $this->postJson('/v1/forms/growth-audit/revisions/'.$rev->id.'/restore')->assertNotFound();
});

it('seeds growth-audit redirect and the service-inquiry store field', function () {
    expect(Form::where('key', 'growth-audit')->first()->published_data['redirect'])->toBe('/growth-audit/thank-you/');
    $fields = collect(Form::where('key', 'service-inquiry')->first()->published_data['fields']);
    expect($fields->pluck('name')->all())->toBe(['name', 'email', 'store', 'message', 'consent']);
    expect($fields->firstWhere('name', 'store'))->toMatchArray(['label' => 'Store URL or brand', 'required' => false, 'width' => 'full', 'max' => 300]);
});

it('seeds growth-audit revenue and ad spend options with exact en dashes', function () {
    $fields = collect(Form::where('key', 'growth-audit')->first()->published_data['fields'])->keyBy('name');
    expect($fields['revenue']['options'])->toBe(['Pre-launch', 'Under $10k / month', '$10k – $50k / month', '$50k – $250k / month', '$250k – $1M / month', 'Over $1M / month', 'Prefer not to say']);
    expect($fields['adSpend']['options'])->toBe(['No ads yet', 'Under $2k / month', '$2k – $10k / month', '$10k – $50k / month', 'Over $50k / month', 'Not sure']);
});

it('editors cannot change notifyChannels; the stored draft value is kept', function () {
    $form = Form::where('key', 'contact')->first();
    $form->forceFill(['published_data' => array_merge($form->published_data, ['notifyChannels' => [5]])])->save();

    // No draft yet: the editor's value is replaced with the published selection.
    $this->actingAs($this->editor)->putJson('/v1/forms/contact/draft', ['config' => array_merge(formConfig('A'), ['notifyChannels' => [7, 8]])])->assertOk();
    expect($form->fresh()->draft_data['notifyChannels'])->toBe([5]);

    // An admin may change it.
    $admin = User::factory()->create(['role' => 'admin', 'two_factor_secret' => 'JBSWY3DPEHPK3PXP', 'two_factor_confirmed_at' => now()]);
    $this->withHeaders(['Origin' => 'https://admin.hiveecommerce.com'])->actingAs($admin)->withSession(['two_factor_passed' => true])
        ->putJson('/v1/forms/contact/draft', ['config' => array_merge(formConfig('B'), ['notifyChannels' => [9]])])->assertOk();
    expect($form->fresh()->draft_data['notifyChannels'])->toBe([9]);

    // With a draft: the editor's save keeps the draft's value, while other changes apply.
    $this->actingAs($this->editor)->withSession(['two_factor_passed' => false])
        ->putJson('/v1/forms/contact/draft', ['config' => array_merge(formConfig('C'), ['notifyChannels' => []])])->assertOk();
    $draft = $form->fresh()->draft_data;
    expect($draft['notifyChannels'])->toBe([9])->and($draft['title'])->toBe('C');
});
