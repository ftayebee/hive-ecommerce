<?php

it('answers health on /v1/health without an /api prefix', function () {
    $this->getJson('/v1/health')->assertOk()->assertExactJson(['ok' => true]);
    $this->getJson('/api/v1/health')->assertNotFound();
});

it('allows CORS only from the site and admin origins', function () {
    $this->withHeaders(['Origin' => 'https://admin.hiveecommerce.com', 'Access-Control-Request-Method' => 'GET'])->options('/v1/health')
        ->assertHeader('Access-Control-Allow-Origin', 'https://admin.hiveecommerce.com')
        ->assertHeader('Access-Control-Allow-Credentials', 'true');
    $this->withHeaders(['Origin' => 'https://evil.test', 'Access-Control-Request-Method' => 'GET'])->options('/v1/health')
        ->assertHeaderMissing('Access-Control-Allow-Origin');
});

it('exposes hive config defaults', function () {
    expect(config('hive.site_url'))->toBe('https://hiveecommerce.com')
        ->and(config('hive.admin_url'))->toBe('https://admin.hiveecommerce.com')
        ->and(config('hive.retention_months'))->toBe(24)
        ->and(config('hive.github.repo'))->toBe('ftayebee/hive-ecommerce')
        ->and(config('hive.github.workflow'))->toBe('site-publish.yml')
        ->and(config('hive.github.ref'))->toBe('main');
});
