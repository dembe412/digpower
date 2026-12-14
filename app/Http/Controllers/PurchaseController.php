<?php

namespace App\Http\Controllers;

use App\Models\Product;
use App\Models\Purchase;
use App\Models\Setting;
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
            'payment_source' => ['required', 'in:mtn,airtel,invest,commission'],
            'transaction_id' => ['required_if:payment_source,mtn,airtel', 'nullable', 'string', 'max:120', 'unique:purchases,transaction_id'],
        ]);

        $fromBalance = in_array($data['payment_source'], ['invest', 'commission'], true);
        $paymentNumber = null;
        if (! $fromBalance) {
            $methods = Setting::get('payment_methods') ?: config('payments.methods', []);
            $paymentNumber = $methods[$data['payment_source']]['number'] ?? null;
            abort_unless(is_string($paymentNumber) && trim($paymentNumber) !== '', 503, 'Selected mobile money payment option is not configured.');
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

    public function cashOut(Request $request, Purchase $purchase, WalletService $wallet)
    {
        abort_unless($purchase->user_id === $request->user()->id, 403);
        $minWithdrawal = config('platform.withdrawal.min', 5000);
        $data = $request->validate([
            'amount' => ['required', 'numeric', 'min:'.$minWithdrawal],
            'phone' => ['required', 'string', 'max:30'],
            'payout_method' => ['required', 'in:mtn,airtel'],
            'account_name' => ['required', 'string', 'max:80'],
            'network' => ['nullable', 'string', 'max:32'],
            'address' => ['nullable', 'string', 'max:120'],
        ], [
            'amount.min' => 'The minimum withdrawal amount is '.number_format((float) $minWithdrawal).' UGX.',
        ]);

        $u = $request->user();
        $phone = $data['phone'];
        $payoutMethod = $data['payout_method'];
        $accountName = $data['account_name'];
        $network = $data['network'] ?? $payoutMethod;
        $address = $data['address'] ?? $phone;
        $amount = bcadd((string) $data['amount'], '0', 6);

        $withdrawal = DB::transaction(function () use ($request, $purchase, $wallet, $phone, $payoutMethod, $accountName, $network, $address, $amount) {
            $locked = Purchase::whereKey($purchase->id)->lockForUpdate()->firstOrFail();
            $available = $locked->availableToCashOut();
            abort_unless($locked->status === 'active' && bccomp($available, '0', 6) > 0, 422, 'No product earnings are available to withdraw.');
            if (bccomp($amount, $available, 6) > 0) {
                throw ValidationException::withMessages(['amount' => ['The amount exceeds your available product earnings.']]);
            }

            $fee = bcdiv(bcmul($amount, (string) config('platform.withdrawal.fee_pct'), 8), '100', 6);
            $net = bcsub($amount, $fee, 6);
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
                'status' => 'pending',
            ]);
            $locked->update(['cashed_out_amount' => bcadd((string) $locked->cashed_out_amount, $amount, 6)]);
            $wallet->creditAndDebit($request->user(), 'commission', $amount, 'product_earnings', 'withdrawal', $withdrawal, ['purchase_id' => $locked->id]);

            return $withdrawal;
        });

        return response()->json($withdrawal->load('purchase'), 201);
    }
}
