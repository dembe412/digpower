<?php

namespace App\Services;

use App\Models\Setting;
use Illuminate\Support\Facades\Cache;
use InvalidArgumentException;

/**
 * USD is the single stored currency across all balances, products, VIP packages, and Stake Rounds.
 * Customers choose USD, EUR, or UGX for display and payment/payout conversion at admin-managed rates.
 */
class CurrencyService
{
    public const BASE = 'USD';

    /** @var list<string> */
    public const SUPPORTED = ['USD', 'EUR', 'UGX'];

    /**
     * Units of each currency per 1 USD (manual admin rates; no live feed).
     *
     * @return array{USD: string, EUR: string, UGX: string}
     */
    public function rates(): array
    {
        $saved = Setting::get('currency_rates', []);
        $defaults = config('platform.currency_rates', ['EUR' => '0.92', 'UGX' => '3750']);

        return [
            'USD' => '1.000000',
            'EUR' => $this->cleanRate($saved['EUR'] ?? $defaults['EUR'] ?? '0.92'),
            'UGX' => $this->cleanRate($saved['UGX'] ?? $defaults['UGX'] ?? '3750'),
        ];
    }

    public function rateFor(string $currency): string
    {
        $code = $this->normalize($currency);

        return $this->rates()[$code];
    }

    /**
     * @param  array{EUR: numeric-string|float|int, UGX: numeric-string|float|int}  $rates
     * @return array{USD: string, EUR: string, UGX: string}
     */
    public function saveRates(array $rates): array
    {
        $eur = $this->cleanRate($rates['EUR']);
        $ugx = $this->cleanRate($rates['UGX']);
        if (bccomp($eur, '0', 6) <= 0 || bccomp($ugx, '0', 6) <= 0) {
            throw new InvalidArgumentException('Currency conversion rates must be greater than zero.');
        }

        Setting::put('currency_rates', [
            'EUR' => $eur,
            'UGX' => $ugx,
        ]);
        Cache::forget('forex_rates');

        return $this->rates();
    }

    public function isSupported(?string $currency): bool
    {
        return is_string($currency) && in_array(strtoupper(trim($currency)), self::SUPPORTED, true);
    }

    public function normalize(?string $currency): string
    {
        $code = strtoupper(trim((string) ($currency ?: self::BASE)));
        if (! in_array($code, self::SUPPORTED, true)) {
            throw new InvalidArgumentException("Unsupported currency [{$currency}].");
        }

        return $code;
    }

    /** Converts a USD amount into the target currency. */
    public function fromUsd(string|float|int $usdAmount, string $currency): string
    {
        $code = $this->normalize($currency);
        $usd = bcadd((string) $usdAmount, '0', 6);
        if ($code === self::BASE) {
            return $usd;
        }

        return bcmul($usd, $this->rateFor($code), 6);
    }

    /** Converts an amount in the given currency into USD. */
    public function toUsd(string|float|int $amount, string $currency): string
    {
        $code = $this->normalize($currency);
        $val = bcadd((string) $amount, '0', 6);
        if ($code === self::BASE) {
            return $val;
        }

        return bcdiv($val, $this->rateFor($code), 6);
    }

    /** Formats an amount in the given currency for human-readable messages. */
    public function format(string|float|int $amount, string $currency): string
    {
        $code = $this->normalize($currency);
        $decimals = $code === 'UGX' ? 0 : 2;

        return number_format((float) $amount, $decimals).' '.$code;
    }

    /**
     * @return array{base: string, supported: list<string>, rates: array{USD: string, EUR: string, UGX: string}, symbols: array{USD: string, EUR: string, UGX: string}}
     */
    public function publicPayload(): array
    {
        return [
            'base' => self::BASE,
            'supported' => self::SUPPORTED,
            'rates' => $this->rates(),
            'symbols' => [
                'USD' => '$',
                'EUR' => '€',
                'UGX' => 'UGX',
            ],
        ];
    }

    private function cleanRate(string|float|int $rate): string
    {
        return bcadd(number_format((float) $rate, 6, '.', ''), '0', 6);
    }
}
