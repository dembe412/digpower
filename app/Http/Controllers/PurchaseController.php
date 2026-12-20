<?php

namespace App\Http\Controllers;

use App\Models\Product;
use App\Models\Purchase;
use App\Models\Setting;
use App\Services\CurrencyService;
use App\Services\ReferralService;
use App\Services\WalletService;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Str;
use Illuminate\Validation\ValidationException;
use RuntimeException;

class PurchaseController extends Controller
{
    public function store(Request $request, Product $product, WalletService $wallet, ReferralService $referrals)
    {
        abort_unless($product->is_active, 404, 'Product is unavailable.');

        $data = $request->validate([
            'payment_source' => ['required', 'in:mtn,airtel,trc20,invest,commission'],
            'transaction_id' => ['required_if:payment_source,mtn,airtel,trc20', 'nullable', 'string', 'max:120', 'unique:purchases,transaction_id'],
        ]);

        $fromBalance = in_array($data['payment_source'], ['invest', 'commission'], true);
        $paymentNumber = null;
        if (! $fromBalance) {
            $methods = Setting::get('payment_methods') ?: config('payments.methods', []);
            $paymentNumber = $methods[$data['payment_source']]['number'] ?? null;
            abort_unless(is_string($paymentNumber) && trim($paymentNumber) !== '', 503, 'Selected payment option is not configured.');
        }

        abort_if($request->user()->purchases()
            ->where('product_id', $product->id)
            ->whereIn('status', ['pending', 'active'])
            ->exists(), 422, 'You already have an open purchase for this product.');

        try {
            $purchase = DB::transaction(function () use ($request, $product, $data, $wallet, $referrals, $fromBalance, $paymentNumber) {
                $purchase = $request->user()->purchases()->create([
                    'product_id' => $product->id,
                    'status' => $fromBalance ? 'active' : 'pending',
                    'payment_method' => $fromBalance ? 'wallet' : $data['payment_source'],
                    'payment_number' => $paymentNumber,
                    'transaction_id' => $data['transaction_id'] ?? 'BAL-'.strtoupper(Str::random(12)),
                    'principal' => $product->cost_price,
                    'daily_income' => $product->daily_income,
                    'duration_days' => $product->duration_days,
                    'requested_at' => now(),
                    'activated_at' => $fromBalance ? now() : null,
                    'matures_at' => $fromBalance && $product->duration_days ? now()->addDays($product->duration_days) : null,
                ]);
                if ($fromBalance) {
                    $wallet->debit($request->user(), $data['payment_source'], (string) $product->cost_price, 'purchase', $purchase, ['product_id' => $product->id]);
                    $referrals->payPurchaseRewards($purchase->fresh('user'));
                }

                return $purchase;
            });
        } catch (RuntimeException $exception) {
            throw ValidationException::withMessages(['payment_source' => $exception->getMessage()]);
        }

        return response()->json($purchase->load('product'), 201);
    }

    public function cashOut(Request $request, Purchase $purchase, WalletService $wallet, CurrencyService $currency)
    {
        abort_unless($purchase->user_id === $request->user()->id, 403);
        $request->validate([
            'currency' => ['nullable', 'string', 'in:USD,EUR,UGX,usd,eur,ugx'],
        ]);
        $inputCurrency = $currency->normalize($request->input('currency', CurrencyService::BASE));
        $minUsd = (string) config('platform.withdrawal.min', 5);
        $minInInput = $currency->fromUsd($minUsd, $inputCurrency);

        $data = $request->validate([
            'currency' => ['nullable', 'string', 'in:USD,EUR,UGX,usd,eur,ugx'],
            'amount' => ['required', 'numeric', 'min:'.(float) $minInInput],
            'phone' => ['required_unless:payout_method,trc20', 'nullable', 'string', 'max:30'],
            'payout_method' => ['required', 'in:mtn,airtel,trc20'],
            'account_name' => ['required', 'string', 'max:80'],
            'network' => ['nullable', 'string', 'max:32'],
            'address' => ['required_if:payout_method,trc20', 'nullable', 'string', 'max:120'],
        ], [
            'amount.min' => 'The minimum withdrawal amount is '.$currency->format($minInInput, $inputCurrency).'.',
            'phone.required_unless' => 'The phone field is required.',
        ]);

        $phone = $data['phone'] ?? null;
        $payoutMethod = $data['payout_method'];
        $accountName = $data['account_name'];
        $network = $data['network'] ?? $payoutMethod;
        $address = $data['address'] ?? $phone;
        $submittedAmount = bcadd((string) $data['amount'], '0', 6);
        $amount = $currency->toUsd($submittedAmount, $inputCurrency);
        $rate = $currency->rateFor($inputCurrency);

        $withdrawal = DB::transaction(function () use ($request, $purchase, $wallet, $currency, $phone, $payoutMethod, $accountName, $network, $address, $amount, $inputCurrency, $rate) {
            $locked = Purchase::whereKey($purchase->id)->lockForUpdate()->firstOrFail();
            $available = $locked->availableToCashOut();
            abort_unless($locked->status === 'active' && bccomp($available, '0', 6) > 0, 422, 'No product earnings are available to withdraw.');
            if (bccomp($amount, $available, 6) > 0) {
                throw ValidationException::withMessages(['amount' => ['The amount exceeds your available product earnings.']]);
            }

            $fee = bcdiv(bcmul($amount, (string) config('platform.withdrawal.fee_pct'), 8), '100', 6);
            $net = bcsub($amount, $fee, 6);
            $payoutAmount = $currency->fromUsd($net, $inputCurrency);
            $withdrawal = $request->user()->withdrawals()->create([
                'purchase_id' => $locked->id,
                'wallet' => 'commission',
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
            $locked->update(['cashed_out_amount' => bcadd((string) $locked->cashed_out_amount, $amount, 6)]);
            $wallet->creditAndDebit($request->user(), 'commission', $amount, 'product_earnings', 'withdrawal', $withdrawal, ['purchase_id' => $locked->id]);

            return $withdrawal;
        });

        return response()->json($withdrawal->load('purchase'), 201);
    }
}
