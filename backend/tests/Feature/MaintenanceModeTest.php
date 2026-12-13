<?php

use App\Models\Submission;
use Database\Seeders\FormSeeder;

beforeEach(function () {
    $this->seed(FormSeeder::class);
    $this->app->maintenanceMode()->activate(['time' => time(), 'retry' => 15, 'status' => 503]);
});

afterEach(function () {
    $this->app->maintenanceMode()->deactivate();
});

it('keeps form submissions, the export and build callbacks reachable during a deploy', function () {
    $this->getJson('/v1/health')->assertStatus(503);

    $this->postJson('/v1/forms/contact/submit', validContact())->assertOk()->assertJson(['ok' => true]);
    expect(Submission::count())->toBe(1);

    expect($this->getJson('/v1/export')->status())->not->toBe(503);
    expect($this->postJson('/v1/deployments/1/status', [])->status())->not->toBe(503);
});
