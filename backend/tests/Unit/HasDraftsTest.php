<?php

use App\Concerns\HasDrafts;
use App\Models\ActivityLog;
use App\Models\User;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Support\Facades\Schema;
use Illuminate\Database\Schema\Blueprint;
use Tests\TestCase;

uses(TestCase::class, RefreshDatabase::class);

class DraftThing extends Model
{
    use HasDrafts;

    protected $guarded = [];
}

beforeEach(function () {
    Schema::create('draft_things', function (Blueprint $t) {
        $t->id();
        $t->json('draft_data')->nullable();
        $t->json('published_data')->nullable();
        $t->unsignedInteger('published_version')->default(0);
        $t->timestamp('published_at')->nullable();
        $t->foreignId('draft_updated_by')->nullable()->constrained('users')->nullOnDelete();
        $t->timestamp('draft_updated_at')->nullable();
        $t->timestamps();
    });
    $this->user = User::factory()->create();
});

it('keeps published data untouched when a draft is saved', function () {
    $m = DraftThing::create(['published_data' => ['a' => 1]]);
    $m->saveDraft(['a' => 2], $this->user);
    expect($m->fresh()->published_data)->toBe(['a' => 1])
        ->and($m->fresh()->editable())->toBe(['a' => 2])
        ->and($m->fresh()->hasDraft())->toBeTrue();
});

it('publishes the draft and keeps the old version as a revision', function () {
    $m = DraftThing::create(['published_data' => ['a' => 1]]);
    $m->saveDraft(['a' => 2], $this->user);
    $m->publish($this->user);
    $m->refresh();
    expect($m->published_data)->toBe(['a' => 2])->and($m->hasDraft())->toBeFalse()
        ->and($m->published_version)->toBe(1)
        ->and($m->published_at)->not->toBeNull()
        ->and($m->revisions()->first()->data)->toBe(['a' => 1])
        ->and($m->revisions()->first()->version)->toBe(0);
    expect(ActivityLog::where('action', 'published')->count())->toBe(1);
});

it('does nothing on publish without a draft', function () {
    $m = DraftThing::create(['published_data' => ['a' => 1]]);
    $m->publish($this->user);
    expect($m->fresh()->published_version)->toBe(0)->and($m->revisions()->count())->toBe(0);
});

it('restores a revision into the draft only', function () {
    $m = DraftThing::create(['published_data' => ['a' => 1]]);
    $m->saveDraft(['a' => 2], $this->user);
    $m->publish($this->user);
    $m->restoreRevision($m->revisions()->first(), $this->user);
    $m->refresh();
    expect($m->published_data)->toBe(['a' => 2])->and($m->draft_data)->toBe(['a' => 1]);
});

it('finds published data by version', function () {
    $m = DraftThing::create([]);
    $m->saveDraft(['a' => 1], $this->user);
    $m->publish($this->user);
    $m->saveDraft(['a' => 2], $this->user);
    $m->publish($this->user);
    $m->refresh();
    expect($m->published_version)->toBe(2)
        ->and($m->publishedConfigForVersion(2))->toBe(['a' => 2])
        ->and($m->publishedConfigForVersion(1))->toBe(['a' => 1])
        ->and($m->publishedConfigForVersion(99))->toBeNull()
        ->and($m->publishedConfigForVersion(1, 0))->toBeNull();
});

it('discards a draft', function () {
    $m = DraftThing::create(['published_data' => ['a' => 1]]);
    $m->saveDraft(['a' => 2], $this->user);
    $m->discardDraft($this->user);
    expect($m->fresh()->hasDraft())->toBeFalse()->and($m->fresh()->published_data)->toBe(['a' => 1]);
});

it('scopes models with drafts', function () {
    $a = DraftThing::create([]);
    DraftThing::create([]);
    $a->saveDraft(['x' => 1], $this->user);
    expect(DraftThing::withDrafts()->pluck('id')->all())->toBe([$a->id]);
});
