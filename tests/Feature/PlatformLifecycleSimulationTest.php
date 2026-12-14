<?php

namespace Tests\Feature;

use App\Models\ChatMessage;
use App\Models\Deposit;
use App\Models\Product;
use App\Models\Purchase;
use App\Models\Setting;
use App\Models\User;
use App\Models\VipLevel;
use App\Models\VipPurchase;
use App\Models\Withdrawal;
use App\Models\YieldBatch;
use App\Modules\StakeRounds\Models\Stake;
use App\Modules\StakeRounds\Services\RoundEngine;
use App\Modules\StakeRounds\Services\StakeService;
use App\Services\DepositService;
use App\Services\ReferralService;
use App\Services\WalletService;
use App\Services\YieldService;
use Carbon\Carbon;
use Database\Seeders\DatabaseSeeder;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Support\Facades\Hash;
use Laravel\Sanctum\Sanctum;
use Tests\TestCase;

class PlatformLifecycleSimulationTest extends TestCase
{
    use RefreshDatabase;

    public function test_full_platform_lifecycle_simulation_with_100_users(): void
    {
        // 1. Initial platform seed (Products, VIP levels, Admins, FAQs)
        $this->seed(DatabaseSeeder::class);

        $superAdmin = User::where('admin_role', 'super_admin')->firstOrFail();
        $opsAdmin = User::where('admin_role', 'admin')->firstOrFail();
        $products = Product::where('is_active', true)->orderBy('sort_order')->get();
        $vipLevels = VipLevel::where('is_active', true)->orderBy('level')->get();

        $this->assertCount(8, $products);
        $this->assertGreaterThanOrEqual(1, $vipLevels->count());

        $walletService = app(WalletService::class);
        $depositService = app(DepositService::class);
        $referralService = app(ReferralService::class);
        $yieldService = app(YieldService::class);
        $stakeEngine = app(RoundEngine::class);
        $stakeService = app(StakeService::class);

        // 2. Generate 100 Users in a 3-tier referral hierarchy
        // Group A: Users 0-9 (Top Leaders, no referrer)
        // Group B: Users 10-39 (L1 invitees of Group A)
        // Group C: Users 40-69 (L2 invitees, referred by Group B)
        // Group D: Users 70-99 (L3 invitees, referred by Group C)
        /** @var User[] $users */
        $users = [];

        for ($i = 0; $i < 100; $i++) {
            $referrerId = null;
            if ($i >= 10 && $i < 40) {
                $referrerId = $users[$i % 10]->id;
            } elseif ($i >= 40 && $i < 70) {
                $referrerId = $users[10 + ($i % 30)]->id;
            } elseif ($i >= 70) {
                $referrerId = $users[40 + ($i % 30)]->id;
            }

            $user = User::create([
                'name' => "Customer {$i}",
                'email' => "customer{$i}@digipowerx.test",
                'phone' => '0770'.str_pad((string) $i, 6, '0', STR_PAD_LEFT),
                'password' => Hash::make('Secret123!'),
                'pin_hash' => Hash::make('123456'),
                'invite_code' => 'SIM'.str_pad((string) $i, 4, '0', STR_PAD_LEFT),
                'referrer_id' => $referrerId,
                'is_active' => true,
                'terms_accepted_at' => now(),
            ]);

            $users[$i] = $user;
        }

        $this->assertCount(100, $users);
        $this->assertSame(103, User::count()); // 100 customers + 3 admins

        // 3. Deposit Simulation: 60 users make deposits (MTN, Airtel, TRC20)
        $depositMethods = ['mtn', 'airtel', 'trc20'];
        $confirmedDepositsTotal = '0';

        for ($i = 0; $i < 60; $i++) {
            $u = $users[$i];
            $method = $depositMethods[$i % 3];
            $amount = (string) (50000 + ($i * 10000)); // 50,000 to 640,000 UGX
            $txid = 'TX-DEP-'.strtoupper(bin2hex(random_bytes(4)))."-{$i}";

            Sanctum::actingAs($u);
            $res = $this->postJson('/api/deposits', [
                'payment_method' => $method,
                'amount' => $amount,
                'txid' => $txid,
                'payer_name' => $u->name,
            ])->assertCreated()->json();

            $deposit = Deposit::findOrFail($res['id']);
            $this->assertSame('pending', $deposit->status);

            // Ops Admin confirms deposit
            Sanctum::actingAs($opsAdmin);
            $this->postJson("/api/admin/deposits/{$deposit->id}/confirm")
                ->assertOk();

            $deposit->refresh();
            $this->assertSame('confirmed', $deposit->status);
            $this->assertTrue(bccomp((string) $u->fresh()->invest_balance, '0', 2) > 0);
            $confirmedDepositsTotal = bcadd($confirmedDepositsTotal, $amount, 2);
        }

        $this->assertSame(60, Deposit::where('status', 'confirmed')->count());

        // Verify referral commissions were distributed to referrers
        $referrersWithCommissions = User::where('commission_balance', '>', 0)->count();
        $this->assertGreaterThan(0, $referrersWithCommissions);

        // 4. Equipment Purchases & Admin Activations: 50 users purchase mineral products
        $activePurchasesCount = 0;
        for ($i = 0; $i < 50; $i++) {
            $u = $users[$i];
            $product = $products[$i % count($products)];
            $txid = "TX-PROD-{$i}-".uniqid();

            Sanctum::actingAs($u);
            $res = $this->postJson("/api/products/{$product->id}/purchases", [
                'payment_source' => 'mtn',
                'transaction_id' => $txid,
            ])->assertCreated()->json();

            $purchase = Purchase::findOrFail($res['id']);
            $this->assertSame('pending', $purchase->status);

            // Ops Admin activates the equipment purchase
            Sanctum::actingAs($opsAdmin);
            $this->postJson("/api/admin/purchases/{$purchase->id}/activate")
                ->assertOk();

            $purchase->refresh();
            $this->assertSame('active', $purchase->status);
            $this->assertNotNull($purchase->activated_at);
            $activePurchasesCount++;
        }

        $this->assertSame(50, $activePurchasesCount);

        // 5. Daily Earnings Simulation: Fast-forward 2 days and test withdrawals
        Carbon::setTestNow(now()->addDays(2));

        $cashedOutEarningsCount = 0;
        $minWithdrawal = (string) config('platform.withdrawal.min', 5000);
        for ($i = 0; $i < 20; $i++) {
            $u = $users[$i];
            $purchase = Purchase::where('user_id', $u->id)->where('status', 'active')->first();
            if (! $purchase) {
                continue;
            }

            $avail = $purchase->availableToCashOut();
            if (bccomp($avail, $minWithdrawal, 6) >= 0) {
                Sanctum::actingAs($u);
                $res = $this->postJson("/api/purchases/{$purchase->id}/cash-out", [
                    'amount' => $avail,
                    'payout_method' => 'mtn',
                    'phone' => $u->phone,
                    'account_name' => $u->name,
                ])->assertCreated()->json();

                $withdrawal = Withdrawal::findOrFail($res['id']);
                $this->assertSame('pending', $withdrawal->status);
                // 7% fee check
                $expectedFee = bcdiv(bcmul($avail, '7', 6), '100', 6);
                $this->assertEqualsWithDelta((float) $expectedFee, (float) $withdrawal->fee, 0.0001);
                $cashedOutEarningsCount++;
            }
        }

        $this->assertGreaterThan(0, $cashedOutEarningsCount);

        // 6. Pro-Rata Yield Distribution Test
        $totalHashrate = User::where('is_admin', false)->sum('invest_balance');
        if (bccomp((string) $totalHashrate, '0', 2) > 0) {
            $batch = YieldBatch::create([
                'period_date' => now()->toDateString(),
                'gross_revenue' => '1000000.000000',
                'fee_pct' => '10.00',
                'proof_url' => 'https://example.com/yield-proof',
                'created_by' => $opsAdmin->id,
            ]);

            $yieldService->distribute($batch);
            $this->assertSame('distributed', $batch->fresh()->status);
        }

        // 7. VIP Membership Lifecycle
        // Let user 0 qualify for VIP
        $topLeader = $users[0];
        $targetVip = $vipLevels->first();
        if ($targetVip) {
            Sanctum::actingAs($topLeader);
            $vipPurchaseRes = $this->postJson("/api/vip/{$targetVip->id}/purchases", [
                'payment_source' => 'manual',
                'transaction_id' => 'VIP-TX-LEADER',
            ])->assertCreated()->json();

            $vipPurchase = VipPurchase::findOrFail($vipPurchaseRes['id']);
            $this->assertSame('pending', $vipPurchase->status);

            Sanctum::actingAs($opsAdmin);
            $this->postJson("/api/admin/vip-purchases/{$vipPurchase->id}/activate")
                ->assertOk();

            $this->assertSame('active', $vipPurchase->fresh()->status);
        }

        // 8. Stake Rounds Lifecycle (Gaming engine)
        // Set up 10 users with adult confirmation and USD/UGX stakes
        $t0 = Carbon::parse('2026-11-20 12:00:00');
        Carbon::setTestNow($t0);
        $stakers = array_slice($users, 20, 10);

        foreach ($stakers as $staker) {
            $stakeService->confirmAdult($staker, '1992-06-15');
            $walletService->credit($staker, 'invest', '100.000000', 'stake_test_fund');
        }

        // Round 1: Normal round with 90% payout cap
        $round1 = $stakeEngine->advance($t0);
        $this->assertSame('open', $round1->status);

        foreach ($stakers as $idx => $staker) {
            $side = $idx % 2 === 0 ? 'usd' : 'ugx';
            $stakeService->enter($staker, $side, '10.000000');
        }

        $this->assertSame(10, Stake::where('stake_round_id', $round1->id)->count());

        // Fast forward into running phase
        $t1 = $t0->copy()->addSeconds(config('stake_rounds.open_seconds', 15) + 1);
        Carbon::setTestNow($t1);
        $round1 = $stakeEngine->advance($t1);
        $this->assertSame('running', $round1->status);

        // Stakers request cash out
        for ($i = 0; $i < 3; $i++) {
            $stakeService->cashOut($stakers[$i]);
        }

        // Advance 1 tick so batch settles payouts
        $tTick = $t1->copy()->addMilliseconds(800);
        Carbon::setTestNow($tTick);
        $stakeEngine->advance($tTick);

        // Verify payouts were credited
        $cashedStakes = Stake::where('stake_round_id', $round1->id)->where('status', 'cashed')->count();
        $this->assertGreaterThan(0, $cashedStakes);

        // Round 2: Mega weekend mode (boosted 96% payout cap)
        Setting::put('stake_mega_weekend', ['enabled' => true, 'payout_cap_pct' => 96]);
        $tRound2 = $t1->copy()->addMinutes(5);
        $round2 = $stakeEngine->advance($tRound2);
        $this->assertSame('open', $round2->status);

        foreach (array_slice($stakers, 0, 4) as $s) {
            $stakeService->enter($s, 'usd', '10.000000');
        }

        $tRound2Running = $tRound2->copy()->addSeconds(config('stake_rounds.open_seconds', 15) + 1);
        Carbon::setTestNow($tRound2Running);
        $round2 = $stakeEngine->advance($tRound2Running);
        $this->assertSame('running', $round2->status);
        // 4 players * 10 = 40 pool. 96% cap = 38.40
        $this->assertEqualsWithDelta(38.4, (float) $round2->cap_total, 0.01);

        // Round 3: Voided round when below min_players (< 2 players) -> automatic stake refund
        $tRound3 = $tRound2Running->copy()->addMinutes(5);
        $round3 = $stakeEngine->advance($tRound3);
        $this->assertSame('open', $round3->status);
        $singlePlayer = $stakers[0];
        $singlePlayerBalBefore = (float) $singlePlayer->fresh()->invest_balance;
        $stakeService->enter($singlePlayer, 'usd', '10.000000');
        $this->assertEqualsWithDelta($singlePlayerBalBefore - 10, (float) $singlePlayer->fresh()->invest_balance, 0.01);

        $tRound3Start = $tRound3->copy()->addSeconds(config('stake_rounds.open_seconds', 15) + 1);
        Carbon::setTestNow($tRound3Start);
        $nextRound = $stakeEngine->advance($tRound3Start);
        $this->assertSame('void', $round3->fresh()->status);
        // Single player stake refunded
        $this->assertEqualsWithDelta($singlePlayerBalBefore, (float) $singlePlayer->fresh()->invest_balance, 0.01);

        // 9. Withdrawals Flow: 30 users withdraw funds (testing both commission and invest wallets)
        $completedWithdrawalsCount = 0;
        for ($i = 0; $i < 30; $i++) {
            $u = $users[$i]->fresh();
            $targetWallet = ($i < 15) ? 'commission' : 'invest';

            // Ensure sufficient withdrawable balance in the target wallet
            $withdrawable = (float) $walletService->withdrawable($u, $targetWallet);
            if ($withdrawable < 10000) {
                $walletService->credit($u, $targetWallet, '50000.000000', 'bonus');
            }

            $withdrawAmount = 10000;
            Sanctum::actingAs($u);
            $res = $this->postJson('/api/withdrawals', [
                'wallet' => $targetWallet,
                'payout_method' => 'mtn',
                'phone' => $u->phone,
                'amount' => $withdrawAmount,
                'pin' => '123456',
            ])->assertCreated()->json();

            $w = Withdrawal::findOrFail($res['id']);
            $this->assertSame('pending', $w->status);
            $this->assertEqualsWithDelta(700.0, (float) $w->fee, 0.001); // 7% fee of 10,000 = 700
            $this->assertEqualsWithDelta(9300.0, (float) $w->net_amount, 0.001);

            // Ops Admin approves and completes withdrawal
            Sanctum::actingAs($opsAdmin);
            $this->postJson("/api/admin/withdrawals/{$w->id}/approve")->assertOk();
            $this->postJson("/api/admin/withdrawals/{$w->id}/complete", ['txid' => 'MTN-PAY-'.uniqid()])->assertOk();

            $this->assertSame('completed', $w->fresh()->status);
            $completedWithdrawalsCount++;
        }

        $this->assertSame(30, $completedWithdrawalsCount);

        // 10. Community Chat Interactions
        for ($i = 0; $i < 10; $i++) {
            Sanctum::actingAs($users[$i]);
            $this->postJson('/api/chat/messages', [
                'type' => 'group',
                'room' => 'community',
                'message' => "Hello from Customer {$i}! Testing mining updates.",
            ])->assertCreated();
        }

        $this->assertGreaterThanOrEqual(10, ChatMessage::where('room', 'community')->count());

        // 11. Forex Conversions
        Sanctum::actingAs($users[0]);
        $walletService->credit($users[0], 'invest', '50000.000000', 'forex_test_fund');
        $this->postJson('/api/forex/convert', [
            'from' => 'UGX',
            'to' => 'USD',
            'amount' => '37500.000000',
        ])->assertOk();

        $this->assertTrue(bccomp((string) $users[0]->fresh()->usd_balance, '0.000000', 2) > 0);

        // 12. Global Platform Invariants & Integrity Audit
        // Invariant 1: No negative balances in any wallet across all 100 users
        foreach (User::all() as $u) {
            $this->assertGreaterThanOrEqual(0, (float) $u->invest_balance, "User {$u->id} has negative invest balance");
            $this->assertGreaterThanOrEqual(0, (float) $u->commission_balance, "User {$u->id} has negative commission balance");
            $this->assertGreaterThanOrEqual(0, (float) $u->usd_balance, "User {$u->id} has negative usd balance");
            $this->assertGreaterThanOrEqual(0, (float) $u->eur_balance, "User {$u->id} has negative eur balance");
        }

        // Invariant 2: Total withdrawals fees correctly retained by platform
        $allWithdrawalFees = Withdrawal::where('status', 'completed')->sum('fee');
        $this->assertGreaterThan(0, (float) $allWithdrawalFees);

        // Invariant 3: Admin oversight summary metrics report cleanly
        Sanctum::actingAs($opsAdmin);
        $overview = $this->getJson('/api/admin/overview')->assertOk()->json();
        $this->assertGreaterThanOrEqual(100, $overview['users']);
        $this->assertGreaterThan(0, (float) $overview['deposits_confirmed']);
        $this->assertGreaterThan(0, (float) $overview['withdrawals_completed']);
    }
}
