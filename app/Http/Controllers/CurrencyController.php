<?php

namespace App\Http\Controllers;

use App\Services\CurrencyService;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;

class CurrencyController extends Controller
{
    public function index(CurrencyService $currency): JsonResponse
    {
        return response()->json($currency->publicPayload());
    }

    public function choose(Request $request): JsonResponse
    {
        $data = $request->validate([
            'currency' => ['required', 'string', 'in:USD,EUR,UGX,usd,eur,ugx'],
        ]);

        $selected = strtoupper($data['currency']);
        $request->user()->forceFill(['display_currency' => $selected])->save();

        return response()->json([
            'message' => "Preferred currency updated to {$selected}.",
            'currency' => $selected,
        ]);
    }
}
