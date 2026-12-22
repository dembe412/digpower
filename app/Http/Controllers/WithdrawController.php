<?php

namespace App\Http\Controllers;

use App\Models\AuditLog;
use App\Models\Setting;
use App\Models\Withdrawal;
use App\Services\CurrencyService;
use App\Services\WalletService;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Illuminate\Validation\ValidationException;
use RuntimeException;

class WithdrawController extends Controller
{
    use Concerns;

    public static function minWithdrawalUsd(): string
    {
        $stored = Setting::get('withdrawal_min');
        $val = is_array($stored) ? ($stored['min'] ?? null) : null;
        if (is_numeric($val) && bccomp((string) $val, '0', 6) > 0) {
            return bcadd('0', (string) $val, 6);
        }

        return bcadd('0', (string) config('platform.withdrawal.min', 5), 6);
    }

    public static function withdrawalFeePct(): string
    {
        $stored = Setting::get('withdrawal_fee_pct');
        $val = is_array($stored) ? ($stored['fee_pct'] ?? null) : null;
        if (is_numeric($val) && bccomp((string) $val, '0', 6) >= 0) {
            return bcadd('0', (string) $val, 6);
        }

        return bcadd('0', (string) config('platform.withdrawal.fee_pct', 7), 6);
    }

    public function options(Request $r, WalletService $wallet, CurrencyService $currency)
    {
        $u = $r->user();

        return response()->json([
            'min' => (float) self::minWithdrawalUsd(),
            'currency' => CurrencyService::BASE,
            'rates' => $currency->rates(),
            'fee_pct' => (float) self::withdrawalFeePct(),
            'providers' => [
                ['key' => 'mtn', 'name' => 'MTN Mobile Money'],
                ['key' => 'airtel', 'name' => 'Airtel Money'],
                ['key' => 'trc20', 'name' => 'Binance'],
            ],
            'phone' => $u->phone,
            'networks' => config('platform.withdrawal.networks'),
            'available' => ['invest' => $wallet->withdrawable($u, 'invest'), 'commission' => $wallet->withdrawable($u, 'commission')],
            'locked_principal' => $wallet->lockedPrincipal($u),
        ]);
    }

    public function index(Request $r)
    {
        return Withdrawal::where('user_id', $r->user()->id)->latest()->paginate(20);
    }

    public function store(Request $r, WalletService $wallet, CurrencyService $currency)
    {
        $r->validate([
            'currency' => ['nullable', 'string', 'in:USD,EUR,UGX,usd,eur,ugx'],
        ]);
        $inputCurrency = $currency->normalize($r->input('currency', CurrencyService::BASE));
        $minUsd = self::minWithdrawalUsd();
        $minInInput = $currency->fromUsd($minUsd, $inputCurrency);

        $d = $r->validate([
            'wallet' => 'required|in:invest,commission',
            'currency' => ['nullable', 'string', 'in:USD,EUR,UGX,usd,eur,ugx'],
            'amount' => ['required', 'numeric', 'min:'.(float) $minInInput],
            'payout_method' => ['nullable', 'string', 'max:32'],
            'phone' => ['nullable', 'string', 'max:30'],
            'account_name' => ['required_if:payout_method,trc20', 'nullable', 'string', 'max:80'],
            'network' => ['nullable', 'string', 'max:32'],
            'address' => ['required_if:payout_method,trc20', 'nullable', 'string', 'max:120'],
        ], [
            'amount.min' => 'The minimum withdrawal amount is '.$currency->format($minInInput, $inputCurrency).'.',
        ]);
        $u = $r->user();
        $this->requireSecurity($r, $u);

        $phone = $d['phone'] ?? $u->phone;
        if (! $phone && empty($d['address'])) {
            throw ValidationException::withMessages(['phone' => ['Please enter a Mobile Money phone number or Binance ID for payout.']]);
        }

        $payoutMethod = $d['payout_method'] ?? 'mobile_money';
        $accountName = $d['account_name'] ?? $u->name;
        $network = $d['network'] ?? $payoutMethod;
        $address = $d['address'] ?? $phone;

        $submittedAmount = bcadd((string) $d['amount'], '0', 6);
        $amount = $currency->toUsd($submittedAmount, $inputCurrency);
        $rate = $currency->rateFor($inputCurrency);
        $fee = bcdiv(bcmul($amount, self::withdrawalFeePct(), 8), '100', 6);
        $net = bcsub($amount, $fee, 6);
        $payoutAmount = $currency->fromUsd($net, $inputCurrency);

        try {
            $w = DB::transaction(function () use ($u, $wallet, $d, $amount, $fee, $net, $phone, $payoutMethod, $accountName, $network, $address, $inputCurrency, $payoutAmount, $rate) {
                if (bccomp($wallet->withdrawable($u, $d['wallet']), $amount, 6) < 0) {
                    throw new RuntimeException('Amount exceeds your withdrawable balance (deposits are locked during the plan window).');
                }
                if ($d['wallet'] === 'commission') {
                    $shortfall = bcsub($amount, (string) $u->fresh()->commission_balance, 6);
                    if (bccomp($shortfall, '0', 6) > 0) {
                        $wallet->pullProductEarningsToCommission($u, $shortfall);
                    }
                }
                $w = Withdrawal::create([
                    'user_id' => $u->id,
                    'wallet' => $d['wallet'],
                    'phone' => $phone,
                    'payout_method' => $payoutMethod,
                    'account_name' => $accountName,
                    'network' => $network,
                    'address' => $address,
                    'amount' => $amount,
                    'fee' => $fee,
                    'net_amount' => $net,
                    'payout_currency' => $inputCurrency,
                    'payout_amount' => $payoutAmount,
                    'exchange_rate' => $rate,
                    'status' => 'pending',
                ]);
                $wallet->debit($u, $d['wallet'], $amount, 'withdrawal', $w);

                return $w;
            });
        } catch (RuntimeException $e) {
            throw ValidationException::withMessages(['amount' => $e->getMessage()]);
        }

        AuditLog::record($u->id, 'withdrawal.requested', $w, ['amount' => $amount]);

        return response()->json($w, 201);
    }
}
