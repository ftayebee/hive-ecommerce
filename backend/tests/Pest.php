<?php

use Illuminate\Foundation\Testing\RefreshDatabase;
use Tests\TestCase;

/*
|--------------------------------------------------------------------------
| Test Case
|--------------------------------------------------------------------------
|
| The closure you provide to your test functions is always bound to a specific PHPUnit test
| case class. By default, that class is "PHPUnit\Framework\TestCase". Of course, you may
| need to change it using the "pest()" function to bind different classes or traits.
|
*/

pest()->extend(TestCase::class)
    ->use(RefreshDatabase::class)
    ->in('Feature');

/*
|--------------------------------------------------------------------------
| Expectations
|--------------------------------------------------------------------------
|
| When you're writing tests, you often need to check that values meet certain conditions. The
| "expect()" function gives you access to a set of "expectations" methods that you can use
| to assert different things. Of course, you may extend the Expectation API at any time.
|
*/

expect()->extend('toBeOne', function () {
    return $this->toBe(1);
});

/*
|--------------------------------------------------------------------------
| Functions
|--------------------------------------------------------------------------
|
| While Pest is very powerful out-of-the-box, you may have some testing code specific to your
| project that you don't want to repeat in every file. Here you can also expose helpers as
| global functions to help you to reduce the number of lines of code in your test files.
|
*/

/**
 * The test client does not keep cookies between requests: carry the response's cookies
 * (decrypted) into the next request so the real session is exercised.
 */
function carryCookies(mixed $test, mixed $response): mixed
{
    $test->withCredentials();
    foreach ($response->headers->getCookies() as $cookie) {
        if ($cookie->getName() === 'XSRF-TOKEN') {
            continue;
        }
        $test->withCookie($cookie->getName(), $response->getCookie($cookie->getName())->getValue());
    }

    return $response;
}

/** A valid public `contact` form payload (version 1, long enough elapsed, empty honeypot). */
function validContact(array $over = []): array
{
    return array_replace([
        'name' => 'Ada Lovelace',
        'email' => 'ada@example.com',
        'company' => 'Analytical Co',
        'message' => 'I would like to talk about growing our Amazon business.',
        'consent' => true,
        'website' => '',
        'elapsed' => 5000,
        'version' => 1,
        'page' => '/contact',
    ], $over);
}
