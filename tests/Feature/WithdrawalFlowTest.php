<?php

namespace Tests\Feature;

use App\Models\User;
use App\Models\Withdrawal;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Http\UploadedFile;
use Illuminate\Support\Facades\Hash;
use Illuminate\Support\Facades\Storage;
use Laravel\Sanctum\Sanctum;
use Tests\TestCase;

class WithdrawalFlowTest extends TestCase
{
    use RefreshDatabase;

    public function test_member_can_request_a_withdrawal_with_a_valid_pin_and_balance_is_debited(): void
    {
        $member = User::factory()->create([
            'is_active' => true,
            'invest_balance' => 100000,
            'pin_hash' => Hash::make('123456'),
        ]);
        Sanctum::actingAs($member);

        $response = $this->postJson('/api/withdrawals', [
            'wallet' => 'invest',
            'network' => 'TRC20',
            'address' => 'T'.str_repeat('A', 33),
            'amount' => 50000,
            'pin' => '123456',
        ]);

        $response->assertCreated()
            ->assertJsonPath('status', 'pending')
            ->assertJsonPath('amount', '50000.000000')
            ->assertJsonPath('fee', '3500.000000')
            ->assertJsonPath('net_amount', '46500.000000');
        $this->assertSame('50000', (string) $member->fresh()->invest_balance);
        $this->assertDatabaseHas('withdrawals', [
            'user_id' => $member->id,
            'wallet' => 'invest',
            'status' => 'pending',
        ]);
    }

    public function test_member_can_request_withdrawal_via_mobile_money_without_crypto_address(): void
    {
        $member = User::factory()->create([
            'is_active' => true,
            'invest_balance' => 100000,
            'phone' => '0770000000',
            'pin_hash' => Hash::make('123456'),
        ]);
        Sanctum::actingAs($member);

        $response = $this->postJson('/api/withdrawals', [
            'wallet' => 'invest',
            'payout_method' => 'mtn',
            'phone' => '0771234567',
            'amount' => 50000,
            'pin' => '123456',
        ]);

        $response->assertCreated()
            ->assertJsonPath('status', 'pending')
            ->assertJsonPath('phone', '0771234567')
            ->assertJsonPath('payout_method', 'mtn')
            ->assertJsonPath('amount', '50000.000000')
            ->assertJsonPath('fee', '3500.000000')
            ->assertJsonPath('net_amount', '46500.000000');
        $this->assertSame('50000', (string) $member->fresh()->invest_balance);
        $this->assertDatabaseHas('withdrawals', [
            'user_id' => $member->id,
            'phone' => '0771234567',
            'payout_method' => 'mtn',
            'status' => 'pending',
        ]);
    }

    public function test_member_can_request_withdrawal_to_binance_with_account_name(): void
    {
        $member = User::factory()->create([
            'is_active' => true,
            'invest_balance' => 100000,
            'pin_hash' => Hash::make('123456'),
        ]);
        Sanctum::actingAs($member);

        $this->getJson('/api/withdraw/options')
            ->assertOk()
            ->assertJsonPath('providers.2.name', 'Binance');

        $response = $this->postJson('/api/withdrawals', [
            'wallet' => 'invest',
            'payout_method' => 'trc20',
            'address' => 'binance-id-12345',
            'account_name' => 'Jane Doe',
            'amount' => 50000,
            'pin' => '123456',
        ]);

        $response->assertCreated()
            ->assertJsonPath('payout_method', 'trc20')
            ->assertJsonPath('address', 'binance-id-12345')
            ->assertJsonPath('account_name', 'Jane Doe');
        $this->assertDatabaseHas('withdrawals', [
            'user_id' => $member->id,
            'payout_method' => 'trc20',
            'address' => 'binance-id-12345',
            'account_name' => 'Jane Doe',
            'status' => 'pending',
        ]);
    }

    public function test_binance_withdrawal_requires_a_binance_id_and_account_name(): void
    {
        $member = User::factory()->create([
            'is_active' => true,
            'invest_balance' => 100000,
            'phone' => '0770000000',
            'pin_hash' => Hash::make('123456'),
        ]);
        Sanctum::actingAs($member);

        $this->postJson('/api/withdrawals', [
            'wallet' => 'invest',
            'payout_method' => 'trc20',
            'amount' => 50000,
            'pin' => '123456',
        ])->assertUnprocessable()
            ->assertJsonValidationErrors(['address', 'account_name']);

        $this->assertDatabaseCount('withdrawals', 0);
    }

    public function test_withdrawal_rejects_amount_below_minimum_five_usd(): void
    {
        $member = User::factory()->create([
            'is_active' => true,
            'invest_balance' => 100000,
            'pin_hash' => Hash::make('123456'),
        ]);
        Sanctum::actingAs($member);

        $this->postJson('/api/withdrawals', [
            'wallet' => 'invest',
            'payout_method' => 'mtn',
            'phone' => '0771234567',
            'amount' => 4.99,
            'pin' => '123456',
        ])->assertUnprocessable()
            ->assertJsonValidationErrors('amount');
        $this->assertDatabaseCount('withdrawals', 0);
    }

    public function test_withdrawal_requires_a_security_pin(): void
    {
        $member = User::factory()->create(['is_active' => true, 'invest_balance' => 100000]);
        Sanctum::actingAs($member);

        $this->postJson('/api/withdrawals', [
            'wallet' => 'invest',
            'network' => 'TRC20',
            'address' => 'T'.str_repeat('A', 33),
            'amount' => 50000,
        ])->assertUnprocessable()
            ->assertJsonValidationErrors('pin');
        $this->assertDatabaseCount('withdrawals', 0);
    }

    public function test_withdrawal_rejects_amount_above_withdrawable_balance_without_debiting(): void
    {
        $member = User::factory()->create([
            'is_active' => true,
            'invest_balance' => 10000,
            'pin_hash' => Hash::make('123456'),
        ]);
        Sanctum::actingAs($member);

        $this->postJson('/api/withdrawals', [
            'wallet' => 'invest',
            'network' => 'TRC20',
            'address' => 'T'.str_repeat('A', 33),
            'amount' => 10001,
            'pin' => '123456',
        ])->assertUnprocessable()
            ->assertJsonValidationErrors('amount');

        $this->assertSame('10000', (string) $member->fresh()->invest_balance);
        $this->assertDatabaseCount('withdrawals', 0);
    }

    public function test_admin_can_approve_complete_and_notify_a_withdrawal(): void
    {
        $member = User::factory()->create(['is_active' => true]);
        $admin = User::factory()->create(['is_admin' => true, 'is_active' => true]);
        $withdrawal = Withdrawal::create([
            'user_id' => $member->id,
            'wallet' => 'invest',
            'network' => 'TRC20',
            'address' => 'T'.str_repeat('A', 33),
            'amount' => 50000,
            'fee' => 500,
            'net_amount' => 49500,
            'status' => 'pending',
        ]);
        Sanctum::actingAs($admin);

        $this->postJson("/api/admin/withdrawals/{$withdrawal->id}/approve")
            ->assertOk()
            ->assertJsonPath('status', 'approved');
        $this->postJson("/api/admin/withdrawals/{$withdrawal->id}/complete", ['txid' => 'CHAIN-TX-001'])
            ->assertOk()
            ->assertJsonPath('status', 'completed')
            ->assertJsonPath('txid', 'CHAIN-TX-001');
        $this->assertDatabaseHas('user_notifications', [
            'user_id' => $member->id,
            'title' => 'Withdrawal sent',
        ]);
    }

    public function test_admin_rejecting_a_withdrawal_refunds_the_wallet(): void
    {
        $member = User::factory()->create(['is_active' => true, 'invest_balance' => 50000]);
        $admin = User::factory()->create(['is_admin' => true, 'is_active' => true]);
        $withdrawal = Withdrawal::create([
            'user_id' => $member->id,
            'wallet' => 'invest',
            'network' => 'TRC20',
            'address' => 'T'.str_repeat('A', 33),
            'amount' => 50000,
            'fee' => 500,
            'net_amount' => 49500,
            'status' => 'pending',
        ]);
        $member->forceFill(['invest_balance' => 0])->save();
        Sanctum::actingAs($admin);

        $this->postJson("/api/admin/withdrawals/{$withdrawal->id}/reject", ['note' => 'Invalid destination'])
            ->assertOk()
            ->assertJsonPath('status', 'rejected');

        $this->assertSame('50000', (string) $member->fresh()->invest_balance);
        $this->assertDatabaseHas('user_notifications', [
            'user_id' => $member->id,
            'title' => 'Withdrawal rejected',
        ]);
    }

    public function test_operations_admin_can_update_minimum_withdrawal_limit(): void
    {
        $opsAdmin = User::factory()->create([
            'is_admin' => true,
            'admin_role' => 'admin',
            'is_active' => true,
        ]);
        $member = User::factory()->create([
            'is_active' => true,
            'commission_balance' => 100,
            'pin_hash' => Hash::make('123456'),
        ]);

        Sanctum::actingAs($opsAdmin);
        $this->putJson('/api/admin/withdrawal-settings', ['min' => 25, 'fee_pct' => 5])
            ->assertOk()
            ->assertJsonPath('min', 25)
            ->assertJsonPath('fee_pct', 5);

        Sanctum::actingAs($member);
        $this->getJson('/api/withdraw/options')
            ->assertOk()
            ->assertJsonPath('min', 25)
            ->assertJsonPath('fee_pct', 5);

        $this->postJson('/api/withdrawals', [
            'wallet' => 'commission',
            'network' => 'TRC20',
            'address' => 'T'.str_repeat('B', 33),
            'amount' => 20,
            'pin' => '123456',
        ])->assertUnprocessable()->assertJsonValidationErrors(['amount']);

        $this->postJson('/api/withdrawals', [
            'wallet' => 'commission',
            'network' => 'TRC20',
            'address' => 'T'.str_repeat('B', 33),
            'amount' => 25,
            'pin' => '123456',
        ])->assertCreated()
            ->assertJsonPath('fee', '1.250000')
            ->assertJsonPath('net_amount', '23.750000');
    }

    public function test_operations_admin_can_upload_product_image_directly(): void
    {
        Storage::fake('public');
        $opsAdmin = User::factory()->create([
            'is_admin' => true,
            'admin_role' => 'admin',
            'is_active' => true,
        ]);

        Sanctum::actingAs($opsAdmin);
        $res = $this->post('/api/admin/products', [
            'name' => 'Custom Miner',
            'code' => 'CUSTOM1',
            'cost_price' => 45,
            'daily_income' => 2.5,
            'duration_days' => 30,
            'sort_order' => 1,
            'is_active' => 1,
            'image' => UploadedFile::fake()->image('miner.png'),
        ], ['Accept' => 'application/json']);

        $res->assertCreated();
        $imagePath = $res->json('image_path');
        $this->assertStringContainsString('/storage/products/', $imagePath);
    }
}
