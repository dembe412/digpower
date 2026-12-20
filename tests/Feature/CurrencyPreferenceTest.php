<?php

namespace Tests\Feature;

use App\Models\Product;
use App\Models\Setting;
use App\Models\User;
use App\Modules\StakeRounds\Models\StakeProfile;
use App\Modules\StakeRounds\Services\RoundEngine;
use Carbon\Carbon;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Support\Facades\Hash;
use Laravel\Sanctum\Sanctum;
use Tests\TestCase;

class CurrencyPreferenceTest extends TestCase
{
    use RefreshDatabase;

    public function test_public_currencies_endpoint_exposes_usd_base_and_admin_rates(): void
    {
        Setting::put('currency_rates', ['EUR' => '0.900000', 'UGX' => '3800.000000']);

        $this->getJson('/api/currencies')
            ->assertOk()
            ->assertJsonPath('base', 'USD')
            ->assertJsonPath('supported', ['USD', 'EUR', 'UGX'])
            ->assertJsonPath('rates.USD', '1.000000')
            ->assertJsonPath('rates.EUR', '0.900000')
            ->assertJsonPath('rates.UGX', '3800.000000');
    }

    public function test_member_can_choose_and_switch_display_currency(): void
    {
        $member = User::factory()->create(['is_active' => true, 'display_currency' => null]);
        Sanctum::actingAs($member);

        $this->putJson('/api/account/currency', ['currency' => 'UGX'])
            ->assertOk()
            ->assertJsonPath('currency', 'UGX');
        $this->assertSame('UGX', $member->fresh()->display_currency);

        $this->putJson('/api/account/currency', ['currency' => 'eur'])
            ->assertOk()
            ->assertJsonPath('currency', 'EUR');
        $this->assertSame('EUR', $member->fresh()->display_currency);

        $this->putJson('/api/account/currency', ['currency' => 'GBP'])
            ->assertUnprocessable();
    }

    public function test_operations_admin_can_update_currency_rates_and_non_ops_are_rejected(): void
    {
        $opsAdmin = User::factory()->create(['is_admin' => true, 'admin_role' => 'admin', 'is_active' => true]);
        $superAdmin = User::factory()->create(['is_admin' => true, 'is_super_admin' => true, 'admin_role' => 'super_admin', 'is_active' => true]);
        $member = User::factory()->create(['is_active' => true]);

        Sanctum::actingAs($member);
        $this->putJson('/api/admin/currency-rates', ['EUR' => 0.95, 'UGX' => 3900])->assertForbidden();

        Sanctum::actingAs($superAdmin);
        $this->putJson('/api/admin/currency-rates', ['EUR' => 0.95, 'UGX' => 3900])->assertForbidden();

        Sanctum::actingAs($opsAdmin);
        $this->putJson('/api/admin/currency-rates', ['EUR' => 0, 'UGX' => -10])->assertUnprocessable();

        $this->putJson('/api/admin/currency-rates', ['EUR' => 0.95, 'UGX' => 3900])
            ->assertOk()
            ->assertJsonPath('rates.EUR', '0.950000')
            ->assertJsonPath('rates.UGX', '3900.000000');

        $this->getJson('/api/admin/currency-rates')
            ->assertOk()
            ->assertJsonPath('rates.EUR', '0.950000')
            ->assertJsonPath('rates.UGX', '3900.000000');
    }

    public function test_deposit_in_ugx_or_eur_is_converted_to_usd_at_admin_rate(): void
    {
        Setting::put('currency_rates', ['EUR' => '0.800000', 'UGX' => '4000.000000']);
        $member = User::factory()->create(['is_active' => true, 'display_currency' => 'UGX']);
        Sanctum::actingAs($member);

        $ugxDeposit = $this->postJson('/api/deposits', [
            'payment_method' => 'mtn',
            'currency' => 'UGX',
            'amount' => 40000,
            'transaction_id' => 'UGX-CONV-1',
        ])->assertCreated();

        $ugxDeposit->assertJsonPath('currency', 'USD')
            ->assertJsonPath('submitted_currency', 'UGX')
            ->assertJsonPath('amount', '10.000000')
            ->assertJsonPath('submitted_amount', '40000.000000')
            ->assertJsonPath('exchange_rate', '4000.000000');

        $eurDeposit = $this->postJson('/api/deposits', [
            'payment_method' => 'trc20',
            'currency' => 'EUR',
            'amount' => 8,
            'transaction_id' => 'EUR-CONV-1',
        ])->assertCreated();

        $eurDeposit->assertJsonPath('currency', 'USD')
            ->assertJsonPath('submitted_currency', 'EUR')
            ->assertJsonPath('amount', '10.000000')
            ->assertJsonPath('submitted_amount', '8.000000')
            ->assertJsonPath('exchange_rate', '0.800000');
    }

    public function test_withdrawal_and_stake_convert_user_currency_to_usd(): void
    {
        Setting::put('currency_rates', ['EUR' => '0.900000', 'UGX' => '4000.000000']);
        $member = User::factory()->create([
            'is_active' => true,
            'invest_balance' => 100,
            'display_currency' => 'UGX',
            'pin_hash' => Hash::make('123456'),
        ]);
        Sanctum::actingAs($member);

        // Withdraw 40,000 UGX = 10 USD (7% fee = 0.70 USD, net = 9.30 USD = 37,200 UGX)
        $w = $this->postJson('/api/withdrawals', [
            'wallet' => 'invest',
            'currency' => 'UGX',
            'payout_method' => 'mtn',
            'phone' => '0771234567',
            'amount' => 40000,
            'pin' => '123456',
        ])->assertCreated();

        $w->assertJsonPath('amount', '10.000000')
            ->assertJsonPath('fee', '0.700000')
            ->assertJsonPath('net_amount', '9.300000')
            ->assertJsonPath('payout_currency', 'UGX')
            ->assertJsonPath('payout_amount', '37200.000000')
            ->assertJsonPath('exchange_rate', '4000.000000');

        $this->assertSame(0, bccomp((string) $member->fresh()->invest_balance, '90', 6));

        // Stake 20,000 UGX = 5 USD
        $engine = app(RoundEngine::class);
        $t0 = Carbon::parse('2026-12-19 10:00:00');
        Carbon::setTestNow($t0);
        $engine->advance($t0);
        StakeProfile::create(['user_id' => $member->id, 'adult_confirmed_at' => $t0, 'daily_limit' => '100']);

        $this->postJson('/api/mining/enter', [
            'side' => 'usd',
            'currency' => 'UGX',
            'amount' => 20000,
        ])->assertCreated()
            ->assertJsonPath('stake.amount', '5.000000');

        $this->assertSame(0, bccomp((string) $member->fresh()->invest_balance, '85', 6));

        Carbon::setTestNow();
    }

    public function test_product_cashout_in_ugx_converts_to_usd(): void
    {
        Setting::put('currency_rates', ['EUR' => '0.900000', 'UGX' => '4000.000000']);
        $member = User::factory()->create(['is_active' => true, 'invest_balance' => 100]);
        $product = Product::create(['code' => 'USDTEST', 'name' => 'USD Test', 'cost_price' => 40, 'daily_income' => 10, 'duration_days' => 30, 'is_active' => true]);
        Sanctum::actingAs($member);

        $purchase = $this->postJson("/api/products/{$product->id}/purchases", ['payment_source' => 'invest'])
            ->assertCreated()
            ->json();

        $this->travelTo(Carbon::parse($purchase['activated_at'])->addDays(2));

        // 20,000 UGX = 5 USD (7% fee = 0.35 USD, net = 4.65 USD = 18,600 UGX)
        $this->postJson("/api/purchases/{$purchase['id']}/cash-out", [
            'currency' => 'UGX',
            'amount' => 20000,
            'payout_method' => 'mtn',
            'phone' => '0771234567',
            'account_name' => 'Test User',
        ])->assertCreated()
            ->assertJsonPath('amount', '5.000000')
            ->assertJsonPath('net_amount', '4.650000')
            ->assertJsonPath('payout_currency', 'UGX')
            ->assertJsonPath('payout_amount', '18600.000000');
    }

    public function test_new_user_registration_saves_preferred_currency(): void
    {
        $response = $this->postJson('/api/auth/register', [
            'email' => 'freshuser@example.com',
            'password' => 'Password123!',
            'password_confirmation' => 'Password123!',
            'display_currency' => 'EUR',
            'accept_terms' => 1,
            'accept_risk' => 1,
        ])->assertCreated();

        $response->assertJsonPath('user.display_currency', 'EUR');
        $this->assertDatabaseHas('users', [
            'email' => 'freshuser@example.com',
            'display_currency' => 'EUR',
        ]);
    }
}
