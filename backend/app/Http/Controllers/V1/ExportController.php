<?php

namespace App\Http\Controllers\V1;

use App\Http\Controllers\Controller;
use App\Publishing\SiteExport;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;

/** Build-time export for the static site. Bearer token; an empty configured token disables it. */
class ExportController extends Controller
{
    public function __invoke(Request $request): JsonResponse
    {
        $expected = (string) config('hive.export_token');
        $given = (string) $request->bearerToken();

        if ($expected === '' || ! hash_equals($expected, $given)) {
            return response()->json(['message' => 'Unauthenticated.'], 401);
        }

        return response()->json(SiteExport::build());
    }
}
