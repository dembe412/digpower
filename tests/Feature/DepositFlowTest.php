<?php

namespace Tests\Feature;

use App\Models\Deposit;
use App\Models\Setting;
use App\Models\User;
use App\Models\VipLevel;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Laravel\Sanctum\Sanctum;
use Tests\TestCase;

class DepositFlowTest extends TestCase
{
    use RefreshDatabase;

    protected function setUp(): void
    {
        parent::setUp();
        VipLevel::firstOrCreate(['level' => 0], ['name' => 'LV0', 'min_deposit' => 0]);
    }

    public function test_options_returns_supported_mobile_money_and_binance_methods(): void
    {
        $methods = config('payments.methods');
        $methods['trc20']['name'] = 'USDT (TRC20)';
        $methods['trc20']['number'] = 'TR7NHqjeKQxGTCi8q8ZY4pL8otSzgjLj6t';
        $methods['trc20']['account_name'] = 'DigiPowerX USDT TRC20 Wallet';
        Setting::put('payment_methods', $methods);
        config([
            'payments.methods.trc20.number' => 'binance-id-123',
            'payments.methods.trc20.account_name' => 'DigiPowerX Binance',
        ]);
        $member = User::factory()->create(['is_active' => true]);
        Sanctum::actingAs($member);

        $response = $this->getJson('/api/deposit/options');

        $response->assertOk()
            ->assertJsonStructure(['methods', 'networks', 'min', 'currency'])
            ->assertJsonFragment(['key' => 'mtn'])
            ->assertJsonFragment(['key' => 'airtel'])
            ->assertJsonFragment([
                'key' => 'trc20',
                'name' => 'Binance',
                'number' => 'binance-id-123',
                'account_name' => 'DigiPowerX Binance',
            ]);
    }

    public function test_member_can_submit_tls_style_deposit_with_transaction_id(): void
    {
        $member = User::factory()->create([
            'is_active' => true,
            'invest_balance' => 0,
            'name' => 'John Doe',
            'phone' => '0770001122',
        ]);
        Sanctum::actingAs($member);

        $response = $this->postJson('/api/deposits', [
            'payment_method' => 'mtn',
            'amount' => 5000,
            'transaction_id' => 'MM-TX-998877',
        ]);

        $response->assertCreated()
            ->assertJsonPath('status', 'pending')
            ->assertJsonPath('payment_method', 'mtn')
            ->assertJsonPath('txid', 'MM-TX-998877');
        $this->assertEquals(5000, $response->json('amount'));

        $this->assertDatabaseHas('deposits', [
            'user_id' => $member->id,
            'payment_method' => 'mtn',
            'txid' => 'MM-TX-998877',
            'status' => 'pending',
        ]);
    }

    public function test_admin_can_confirm_deposit_and_funds_credit_to_invest_wallet(): void
    {
        $member = User::factory()->create([
            'is_active' => true,
            'invest_balance' => 0,
        ]);
        $admin = User::factory()->create([
            'is_admin' => true,
            'is_active' => true,
        ]);

        $deposit = Deposit::create([
            'user_id' => $member->id,
            'network' => 'mtn',
            'payment_method' => 'mtn',
            'payment_number' => '0770000000',
            'amount' => 100,
            'txid' => 'MTN-884422',
            'status' => 'pending',
        ]);

        Sanctum::actingAs($admin);
        $response = $this->postJson("/api/admin/deposits/{$deposit->id}/confirm");

        $response->assertOk()
            ->assertJsonPath('status', 'confirmed');

        $this->assertTrue(bccomp((string) $member->fresh()->invest_balance, '100', 2) === 0);
        $this->assertDatabaseHas('deposits', [
            'id' => $deposit->id,
            'status' => 'confirmed',
        ]);
    }

    public function test_legacy_two_step_deposit_flow_still_works(): void
    {
        $member = User::factory()->create(['is_active' => true]);
        Sanctum::actingAs($member);

        $createResponse = $this->postJson('/api/deposits', [
            'network' => 'TRC20',
            'amount' => 5000,
        ]);

        $createResponse->assertCreated()
            ->assertJsonPath('status', 'pending');

        $depositId = $createResponse->json('id');

        $txidResponse = $this->postJson("/api/deposits/{$depositId}/txid", [
            'txid' => 'TX-ON-CHAIN-12345678',
        ]);

        $txidResponse->assertOk()
            ->assertJsonPath('txid', 'TX-ON-CHAIN-12345678');
    }

    public function test_binance_deposit_is_unavailable_until_receiving_id_is_configured(): void
    {
        $methods = config('payments.methods');
        $methods['trc20']['number'] = 'TR7NHqjeKQxGTCi8q8ZY4pL8otSzgjLj6t';
        $methods['trc20']['account_name'] = 'DigiPowerX USDT TRC20 Wallet';
        Setting::put('payment_methods', $methods);
        config(['payments.methods.trc20.number' => '']);
        $member = User::factory()->create(['is_active' => true]);
        Sanctum::actingAs($member);

        $this->postJson('/api/deposits', [
            'payment_method' => 'trc20',
            'amount' => 10,
            'transaction_id' => 'BINANCE-UNCONFIGURED',
        ])->assertServiceUnavailable();

        $this->assertDatabaseCount('deposits', 0);
    }

    public function test_member_can_submit_high_tier_ugx_deposit_above_one_million(): void
    {
        $member = User::factory()->create(['is_active' => true]);
        Sanctum::actingAs($member);

        $response = $this->postJson('/api/deposits', [
            'payment_method' => 'mtn',
            'amount' => 5000000,
            'transaction_id' => 'MTN-HIGH-TIER-5M',
        ]);

        $response->assertCreated()
            ->assertJsonPath('status', 'pending')
            ->assertJsonPath('txid', 'MTN-HIGH-TIER-5M');
        $this->assertSame(5000000.0, (float) $response->json('amount'));
    }

    public function test_operations_admin_can_update_minimum_deposit_limit(): void
    {
        config(['payments.methods.trc20.number' => 'binance-id-123']);
        $opsAdmin = User::factory()->create([
            'is_admin' => true,
            'admin_role' => 'admin',
            'is_active' => true,
        ]);
        $member = User::factory()->create(['is_active' => true]);

        Sanctum::actingAs($opsAdmin);
        $this->putJson('/api/admin/withdrawal-settings', ['min' => 5, 'deposit_min' => 15, 'fee_pct' => 7])
            ->assertOk()
            ->assertJsonPath('deposit_min', 15);

        Sanctum::actingAs($member);
        $this->getJson('/api/deposit/options')
            ->assertOk()
            ->assertJsonPath('min', 15);

        $this->postJson('/api/deposits', [
            'payment_method' => 'trc20',
            'amount' => 10,
            'currency' => 'USD',
            'transaction_id' => 'DEP-BELOW-MIN',
        ])->assertUnprocessable()->assertJsonValidationErrors(['amount']);

        $this->postJson('/api/deposits', [
            'payment_method' => 'trc20',
            'amount' => 15,
            'currency' => 'USD',
            'transaction_id' => 'DEP-AT-MIN',
        ])->assertCreated();
    }
}
