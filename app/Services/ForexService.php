<?php

namespace App\Services;

use App\Models\Transaction;
use App\Models\User;
use Illuminate\Support\Facades\DB;
use RuntimeException;

class ForexService
{
    public function __construct(private CurrencyService $currency) {}

    public function rates(): array
    {
        $adminRates = $this->currency->rates();
        $usdToUgx = (float) $adminRates['UGX'];
        $usdToEur = max(0.000001, (float) $adminRates['EUR']);
        $eurToUsd = 1 / $usdToEur;
        $eurToUgx = $eurToUsd * $usdToUgx;

        return [
            'USD_UGX' => round($usdToUgx, 2),
            'USD_EUR' => round($usdToEur, 6),
            'EUR_UGX' => round($eurToUgx, 2),
            'EUR_USD' => round($eurToUsd, 4),
            'UGX_USD' => round(1 / max(1, $usdToUgx), 6),
            'UGX_EUR' => round(1 / max(1, $eurToUgx), 6),
            'rates' => [
                'USD' => [
                    'currency' => 'USD',
                    'symbol' => '$',
                    'rate' => round($usdToUgx, 2),
                    'formatted' => '1 USD = '.number_format($usdToUgx, 0).' UGX',
                    'change_pct' => 0.0,
                ],
                'EUR' => [
                    'currency' => 'EUR',
                    'symbol' => '€',
                    'rate' => round($eurToUgx, 2),
                    'per_usd' => round($usdToEur, 6),
                    'formatted' => '1 USD = '.rtrim(rtrim(number_format($usdToEur, 4, '.', ''), '0'), '.').' EUR',
                    'change_pct' => 0.0,
                ],
            ],
            'updated_at' => now()->toIso8601String(),
        ];
    }

    public function rate(string $from, string $to): float
    {
        $from = strtoupper(trim($from));
        $to = strtoupper(trim($to));

        if ($from === $to) {
            return 1.0;
        }

        $rates = $this->rates();

        if ($from === 'USD' && $to === 'UGX') {
            return (float) $rates['USD_UGX'];
        }
        if ($from === 'UGX' && $to === 'USD') {
            return (float) $rates['UGX_USD'];
        }
        if ($from === 'EUR' && $to === 'UGX') {
            return (float) $rates['EUR_UGX'];
        }
        if ($from === 'UGX' && $to === 'EUR') {
            return (float) $rates['UGX_EUR'];
        }
        if ($from === 'EUR' && $to === 'USD') {
            return (float) $rates['EUR_USD'];
        }
        if ($from === 'USD' && $to === 'EUR') {
            return (float) $rates['USD_EUR'];
        }

        throw new RuntimeException("Unsupported conversion from {$from} to {$to}");
    }

    public function convert(User $user, string $from, string $to, float $amount): array
    {
        $from = strtoupper(trim($from));
        $to = strtoupper(trim($to));

        if ($from === $to) {
            throw new RuntimeException('Cannot convert to the same currency.');
        }

        if ($amount <= 0) {
            throw new RuntimeException('Conversion amount must be greater than zero.');
        }

        $rate = $this->rate($from, $to);
        $converted = round($amount * $rate, 6);

        return DB::transaction(function () use ($user, $from, $to, $amount, $rate, $converted) {
            $u = User::whereKey($user->id)->lockForUpdate()->firstOrFail();

            $fromCol = match ($from) {
                'UGX' => 'invest_balance',
                'USD' => 'usd_balance',
                'EUR' => 'eur_balance',
                default => throw new RuntimeException("Invalid source currency {$from}"),
            };

            $toCol = match ($to) {
                'UGX' => 'invest_balance',
                'USD' => 'usd_balance',
                'EUR' => 'eur_balance',
                default => throw new RuntimeException("Invalid target currency {$to}"),
            };

            $currentFrom = (float) $u->{$fromCol};
            if ($currentFrom < $amount) {
                throw new RuntimeException("Insufficient {$from} balance. You have ".number_format($currentFrom, 2)." {$from}.");
            }

            $u->{$fromCol} = bcsub((string) $u->{$fromCol}, (string) $amount, 6);
            $u->{$toCol} = bcadd((string) $u->{$toCol}, (string) $converted, 6);
            $u->save();

            Transaction::create([
                'user_id' => $u->id,
                'wallet' => 'invest',
                'type' => 'forex_conversion',
                'amount' => $from === 'UGX' ? bcmul('-1', (string) $amount, 6) : (string) $converted,
                'balance_after' => $u->invest_balance,
                'meta' => [
                    'from' => $from,
                    'to' => $to,
                    'from_amount' => $amount,
                    'to_amount' => $converted,
                    'rate' => $rate,
                ],
            ]);

            return [
                'from' => $from,
                'to' => $to,
                'amount' => $amount,
                'rate' => $rate,
                'converted_amount' => $converted,
                'balances' => [
                    'ugx' => (string) $u->invest_balance,
                    'usd' => (string) $u->usd_balance,
                    'eur' => (string) $u->eur_balance,
                ],
            ];
        });
    }
}
