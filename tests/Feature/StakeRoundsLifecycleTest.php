<?php

namespace Tests\Feature;

use App\Models\Deposit;
use App\Models\Product;
use App\Models\Setting;
use App\Models\User;
use App\Models\VipLevel;
use App\Modules\StakeRounds\Models\Stake;
use App\Modules\StakeRounds\Models\StakeProfile;
use App\Modules\StakeRounds\Models\StakeRound;
use App\Modules\StakeRounds\Services\RoundEngine;
use App\Services\WalletService;
use Carbon\Carbon;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Support\Facades\Crypt;
use Illuminate\Support\Facades\Hash;
use Laravel\Sanctum\Sanctum;
use Tests\TestCase;

class StakeRoundsLifecycleTest extends TestCase
{
    use RefreshDatabase;

    protected function tearDown(): void
    {
        Carbon::setTestNow();
        parent::tearDown();
    }

    private function createStaker(string $balanceUsd = '200.000000'): User
    {
        $user = User::factory()->create(['is_active' => true, 'pin_hash' => Hash::make('123456')]);
        app(WalletService::class)->credit($user, 'invest', $balanceUsd, 'deposit');
        StakeProfile::create([
            'user_id' => $user->id,
            'adult_confirmed_at' => now(),
            'daily_limit' => '1000.000000',
        ]);

        return $user;
    }

    public function test_settled_rounds_endpoint_loads_the_latest_hundred_and_older_pages(): void
    {
        $user = User::factory()->create(['is_active' => true]);
        Sanctum::actingAs($user);

        $now = now();
        $rounds = [];

        for ($roundNumber = 1; $roundNumber <= 1002; $roundNumber++) {
            $rounds[] = [
                'status' => 'settled',
                'opens_at' => $now,
                'starts_at' => $now,
                'ended_at' => $now,
                'server_seed_hash' => hash('sha256', "round-{$roundNumber}"),
                'server_seed' => Crypt::encryptString("round-{$roundNumber}"),
                'volatility_bp' => 60,
                'tick_ms' => 500,
                'created_at' => $now,
                'updated_at' => $now,
            ];
        }

        StakeRound::insert($rounds);

        $latestRounds = $this->getJson('/api/mining/rounds?status=settled')->assertOk();

        $this->assertCount(100, $latestRounds->json('data'));
        $this->assertSame(1002, $latestRounds->json('data.0.id'));
        $this->assertSame(903, $latestRounds->json('data.99.id'));
        $this->assertSame(11, $latestRounds->json('last_page'));

        $olderRounds = $this->getJson('/api/mining/rounds?status=settled&page=2')->assertOk();

        $this->assertCount(100, $olderRounds->json('data'));
        $this->assertSame(902, $olderRounds->json('data.0.id'));
        $this->assertSame(803, $olderRounds->json('data.99.id'));
    }

    public function test_full_http_round_lifecycle_with_multi_currency_entries_and_provably_fair_verify(): void
    {
        Setting::put('currency_rates', ['EUR' => '0.900000', 'UGX' => '4000.000000']);
        $t0 = Carbon::parse('2026-12-19 12:00:00');
        Carbon::setTestNow($t0);

        $a = $this->createStaker('200.000000');
        $b = $this->createStaker('200.000000');
        $c = $this->createStaker('200.000000');

        // A opens mining/current -> opens round 1 without exposing server_seed
        Sanctum::actingAs($a);
        $stateRes = $this->getJson('/api/mining/current')->assertOk();
        $roundId = $stateRes->json('round.id');
        $seedHash = $stateRes->json('round.server_seed_hash');
        $this->assertSame('open', $stateRes->json('round.status'));
        $this->assertArrayNotHasKey('server_seed', $stateRes->json('round'));

        // A enters 100 USD, B enters 90 EUR (= 100 USD), C enters 400,000 UGX (= 100 USD)
        $this->postJson('/api/mining/enter', ['side' => 'usd', 'currency' => 'USD', 'amount' => 100])->assertCreated();
        Sanctum::actingAs($b);
        $this->postJson('/api/mining/enter', ['side' => 'ugx', 'currency' => 'EUR', 'amount' => 90])->assertCreated();
        Sanctum::actingAs($c);
        $this->postJson('/api/mining/enter', ['side' => 'usd', 'currency' => 'UGX', 'amount' => 400000])->assertCreated();

        // Advance past open_seconds so round starts running
        $tStart = $t0->copy()->addSeconds(16);
        Carbon::setTestNow($tStart);
        $running = app(RoundEngine::class)->advance($tStart);
        $this->assertSame('running', $running->status);
        $this->assertSame('300.000000', (string) $running->pool_total);
        $this->assertSame('270.000000', (string) $running->cap_total);

        Carbon::setTestNow($tStart->copy()->addMilliseconds(600));
        Sanctum::actingAs($a);
        $liveState = $this->getJson('/api/mining/current')->assertOk();
        $this->assertCount(2, $liveState->json('round.index_series_ppm'));
        $this->assertSame(1000000, $liveState->json('round.index_series_ppm.0'));

        // Tick 1: A and B request cashout
        $this->postJson('/api/mining/cashout')->assertOk()->assertJsonPath('status', 'cashout_requested');
        Sanctum::actingAs($b);
        $this->postJson('/api/mining/cashout')->assertOk()->assertJsonPath('status', 'cashout_requested');

        // Tick 2: A & B settle; C requests cashout
        Carbon::setTestNow($tStart->copy()->addMilliseconds(1200));
        $this->getJson('/api/mining/current')->assertOk();
        Sanctum::actingAs($c);
        $this->postJson('/api/mining/cashout')->assertOk();

        // Tick 3: C settles and breaches 90% cap -> round settles as cap_reached
        Carbon::setTestNow($tStart->copy()->addMilliseconds(1700));
        $this->getJson('/api/mining/current')->assertOk();

        $settled = StakeRound::findOrFail($roundId);
        $this->assertSame('settled', $settled->status);
        $this->assertSame('cap_reached', $settled->end_reason);
        $this->assertLessThanOrEqual(0, bccomp((string) $settled->paid_total, '270.000000', 6));
        $this->assertGreaterThanOrEqual(0, bccomp((string) $settled->house_take, '30.000000', 6));

        // History, rounds, and verify endpoints all work cleanly
        Sanctum::actingAs($a);
        $this->getJson('/api/mining/history')->assertOk()->assertJsonCount(1, 'data');
        $this->getJson('/api/mining/rounds')->assertOk()->assertJsonPath('data.0.id', $roundId);
        $settledRounds = $this->getJson('/api/mining/rounds?status=settled')->assertOk()->assertJsonPath('data.0.id', $roundId);
        $this->assertNotEmpty($settledRounds->json('data.0.index_series_ppm'));
        $this->assertSame(1000000, $settledRounds->json('data.0.index_series_ppm.0'));
        $verify = $this->getJson("/api/mining/rounds/{$roundId}/verify")->assertOk();
        $this->assertSame($seedHash, hash('sha256', (string) $verify->json('server_seed')));
        $this->assertNotEmpty($verify->json('index_series_ppm'));
    }

    public function test_underfilled_round_voids_and_refunds_stake(): void
    {
        $t0 = Carbon::parse('2026-12-19 13:00:00');
        Carbon::setTestNow($t0);
        $a = $this->createStaker('100.000000');

        Sanctum::actingAs($a);
        $roundId = $this->getJson('/api/mining/current')->assertOk()->json('round.id');
        $this->postJson('/api/mining/enter', ['side' => 'usd', 'amount' => 25])->assertCreated();
        $this->assertSame(0, bccomp((string) $a->fresh()->invest_balance, '75', 6));

        Carbon::setTestNow($t0->copy()->addSeconds(16));
        $this->getJson('/api/mining/current')->assertOk();

        $this->assertSame('void', StakeRound::findOrFail($roundId)->status);
        $this->assertSame('refunded', Stake::where('stake_round_id', $roundId)->value('status'));
        $this->assertSame(0, bccomp((string) $a->fresh()->invest_balance, '100', 6));
        $this->getJson('/api/mining/rounds?status=settled')->assertOk()->assertJsonCount(0, 'data');
        $this->getJson('/api/mining/rounds?status=void')->assertUnprocessable()->assertJsonValidationErrors(['status']);
    }

    public function test_timeout_auto_settles_remaining_stakes_within_cap(): void
    {
        $t0 = Carbon::parse('2026-12-19 14:00:00');
        Carbon::setTestNow($t0);
        $a = $this->createStaker('200.000000');
        $b = $this->createStaker('200.000000');

        Sanctum::actingAs($a);
        $roundId = $this->getJson('/api/mining/current')->assertOk()->json('round.id');
        $this->postJson('/api/mining/enter', ['side' => 'usd', 'amount' => 100])->assertCreated();
        Sanctum::actingAs($b);
        $this->postJson('/api/mining/enter', ['side' => 'ugx', 'amount' => 100])->assertCreated();

        $tStart = $t0->copy()->addSeconds(16);
        Carbon::setTestNow($tStart);
        $this->getJson('/api/mining/current')->assertOk();

        Carbon::setTestNow($tStart->copy()->addSeconds(121));
        $this->getJson('/api/mining/current')->assertOk();

        $settled = StakeRound::findOrFail($roundId);
        $this->assertSame('settled', $settled->status);
        $this->assertSame('timeout', $settled->end_reason);
        $this->assertLessThanOrEqual(0, bccomp((string) $settled->paid_total, '180.000000', 6));
    }

    public function test_daily_limit_cooling_off_self_exclusion_and_locked_deposit_protection(): void
    {
        Setting::put('currency_rates', ['EUR' => '0.900000', 'UGX' => '4000.000000']);
        $t0 = Carbon::parse('2026-12-19 15:00:00');
        Carbon::setTestNow($t0);
        $user = $this->createStaker('500.000000');
        Sanctum::actingAs($user);

        $this->getJson('/api/mining/current')->assertOk();

        // Lowering limit (200,000 UGX = 50 USD) applies immediately
        $this->postJson('/api/mining/profile/limit', ['daily_limit' => 200000, 'currency' => 'UGX'])
            ->assertOk()
            ->assertJsonPath('daily_limit', '50.000000');

        // Raising limit (100 USD) is delayed 24 hours
        $this->postJson('/api/mining/profile/limit', ['daily_limit' => 100, 'currency' => 'USD'])
            ->assertOk()
            ->assertJsonPath('daily_limit', '50.000000')
            ->assertJsonPath('pending_daily_limit', '100.000000');

        // Staking above 50 USD is rejected
        $this->postJson('/api/mining/enter', ['side' => 'usd', 'amount' => 51])->assertUnprocessable();

        // Active deposit in Invest wallet can be staked, while exceeding Invest balance is rejected
        Deposit::create([
            'user_id' => $user->id,
            'network' => 'mtn',
            'amount' => 500,
            'status' => 'confirmed',
            'confirmed_at' => now(),
            'window_ends_at' => now()->addDays(30),
        ]);
        $this->postJson('/api/mining/enter', ['side' => 'usd', 'amount' => 10])->assertCreated();

        // Self-exclusion requires PIN and blocks staking
        $this->postJson('/api/mining/profile/exclude', ['days' => 7, 'pin' => '123456'])->assertOk();
        $this->getJson('/api/mining/profile')->assertOk()->assertJsonStructure(['adult_confirmed_at', 'daily_limit', 'self_excluded_until']);
        $this->postJson('/api/mining/enter', ['side' => 'usd', 'amount' => 10])->assertUnprocessable();
    }

    public function test_admin_stake_rounds_and_stakes_endpoints_return_valid_responses(): void
    {
        $admin = User::factory()->create(['is_admin' => true, 'admin_role' => 'admin', 'is_active' => true]);
        $t0 = Carbon::parse('2026-12-19 16:00:00');
        Carbon::setTestNow($t0);
        $a = $this->createStaker('100.000000');

        Sanctum::actingAs($a);
        $roundId = $this->getJson('/api/mining/current')->assertOk()->json('round.id');
        $this->postJson('/api/mining/enter', ['side' => 'usd', 'amount' => 10])->assertCreated();

        Sanctum::actingAs($admin);
        $this->getJson('/api/admin/stake/rounds')->assertOk()->assertJsonPath('data.0.id', $roundId);
        $this->getJson("/api/admin/stake/rounds/{$roundId}/stakes")->assertOk()->assertJsonCount(1);
    }

    public function test_commission_wallet_totals_stake_rounds_payouts_and_product_earnings_together(): void
    {
        VipLevel::firstOrCreate(['level' => 0], ['name' => 'No equipment', 'min_deposit' => 0]);
        $t0 = Carbon::parse('2026-12-19 17:00:00');
        Carbon::setTestNow($t0);

        $member = $this->createStaker('200.000000');
        $other = $this->createStaker('200.000000');
        $product = Product::create([
            'code' => 'COMMTEST',
            'name' => 'Comm Test',
            'cost_price' => 50,
            'daily_income' => 10,
            'duration_days' => 30,
            'is_active' => true,
        ]);

        // 1. Member buys a product ($50 from invest -> invest = $150)
        Sanctum::actingAs($member);
        $this->postJson("/api/products/{$product->id}/purchases", ['payment_source' => 'invest'])->assertCreated();

        // 2. Member and other enter Stake Round ($20 each -> member invest = $130)
        $this->getJson('/api/mining/current')->assertOk();
        $this->postJson('/api/mining/enter', ['side' => 'usd', 'amount' => 20])->assertCreated();
        Sanctum::actingAs($other);
        $this->postJson('/api/mining/enter', ['side' => 'ugx', 'amount' => 20])->assertCreated();

        $tStart = $t0->copy()->addSeconds(16);
        Carbon::setTestNow($tStart);
        app(RoundEngine::class)->advance($tStart);

        // Member cashes out on tick 1 -> payout goes to commission_balance
        Carbon::setTestNow($tStart->copy()->addMilliseconds(600));
        Sanctum::actingAs($member);
        $this->postJson('/api/mining/cashout')->assertOk();
        Carbon::setTestNow($tStart->copy()->addMilliseconds(1200));
        app(RoundEngine::class)->advance();

        $stakePayout = (string) Stake::where('user_id', $member->id)->firstOrFail()->payout;
        $this->assertGreaterThan(0, (float) $stakePayout);
        $this->assertSame(0, bccomp((string) $member->fresh()->commission_balance, $stakePayout, 6));

        // 3. Advance 2 days so product earns $20 daily income
        Carbon::setTestNow($t0->copy()->addDays(2));
        $expectedTotalCommission = bcadd($stakePayout, '20.000000', 6);

        $this->getJson('/api/home')
            ->assertOk()
            ->assertJsonPath('wallets.commission', $expectedTotalCommission);

        $this->getJson('/api/me')
            ->assertOk()
            ->assertJsonPath('total_commission', $expectedTotalCommission);

        // 4. Member can withdraw from unified commission wallet (combining stake payout + product earnings)
        $withdrawAmount = bcadd($stakePayout, '5.000000', 6);
        $this->postJson('/api/withdrawals', [
            'wallet' => 'commission',
            'payout_method' => 'mtn',
            'phone' => '0771234567',
            'amount' => (float) $withdrawAmount,
            'pin' => '123456',
        ])->assertCreated();

        $remainingExpected = bcsub($expectedTotalCommission, $withdrawAmount, 6);
        $this->assertSame(0, bccomp(app(WalletService::class)->totalCommission($member->fresh()), $remainingExpected, 4));
    }

    public function test_staking_uses_invest_first_then_commission_or_commission_only(): void
    {
        Carbon::setTestNow(Carbon::parse('2026-12-21 12:00:00'));

        // 1. User with partial Invest ($4) + Commission ($20) stakes $10 -> takes $4 Invest + $6 Commission
        $splitUser = $this->createStaker('4.000000');
        $splitUser->forceFill(['commission_balance' => '20.000000'])->save();

        // 2. User with $0 Invest + $15 Commission stakes $10 -> takes $10 Commission
        $commOnlyUser = $this->createStaker('0.000000');
        $commOnlyUser->forceFill(['commission_balance' => '15.000000'])->save();

        // 3. User with $2 Invest + $3 Commission cannot stake $10
        $brokeUser = $this->createStaker('2.000000');
        $brokeUser->forceFill(['commission_balance' => '3.000000'])->save();

        Sanctum::actingAs($splitUser);
        $this->getJson('/api/mining/current')->assertOk();
        $this->postJson('/api/mining/enter', ['side' => 'usd', 'amount' => 10])->assertCreated();
        $this->assertSame(0, bccomp((string) $splitUser->fresh()->invest_balance, '0.000000', 6));
        $this->assertSame(0, bccomp((string) $splitUser->fresh()->commission_balance, '14.000000', 6));

        Sanctum::actingAs($commOnlyUser);
        $this->postJson('/api/mining/enter', ['side' => 'ugx', 'amount' => 10])->assertCreated();
        $this->assertSame(0, bccomp((string) $commOnlyUser->fresh()->invest_balance, '0.000000', 6));
        $this->assertSame(0, bccomp((string) $commOnlyUser->fresh()->commission_balance, '5.000000', 6));

        Sanctum::actingAs($brokeUser);
        $this->postJson('/api/mining/enter', ['side' => 'usd', 'amount' => 10])->assertUnprocessable();
    }
}
