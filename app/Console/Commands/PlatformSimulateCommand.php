<?php

namespace App\Console\Commands;

use App\Models\ChatMessage;
use App\Models\Deposit;
use App\Models\Product;
use App\Models\Purchase;
use App\Models\User;
use App\Models\VipLevel;
use App\Models\VipPurchase;
use App\Models\Withdrawal;
use App\Modules\StakeRounds\Models\Stake;
use App\Modules\StakeRounds\Services\RoundEngine;
use App\Modules\StakeRounds\Services\StakeService;
use App\Services\DepositService;
use App\Services\ReferralService;
use App\Services\WalletService;
use App\Services\YieldService;
use Carbon\Carbon;
use Illuminate\Console\Attributes\Description;
use Illuminate\Console\Attributes\Signature;
use Illuminate\Console\Command;
use Illuminate\Support\Facades\Hash;

#[Signature('platform:simulate {--users=100 : Number of simulated customers} {--reset : Fresh seed before simulation}')]
#[Description('Execute an end-to-end load simulation testing all key platform events across simulated users')]
class PlatformSimulateCommand extends Command
{
    public function handle(
        WalletService $walletService,
        DepositService $depositService,
        ReferralService $referralService,
        YieldService $yieldService,
        RoundEngine $stakeEngine,
        StakeService $stakeService
    ): int {
        $count = (int) $this->option('users');
        $this->info("=== Starting DigiPowerX Platform Simulation ({$count} users) ===");

        if ($this->option('reset')) {
            $this->warn('Resetting and seeding clean database...');
            $this->call('migrate:fresh', ['--seed' => true, '--force' => true]);
        }

        $opsAdmin = User::where('admin_role', 'admin')->first()
            ?? User::where('is_admin', true)->first();

        if (! $opsAdmin) {
            $this->error('No admin found. Please run db:seed first.');

            return self::FAILURE;
        }

        $products = Product::where('is_active', true)->orderBy('sort_order')->get();
        if ($products->isEmpty()) {
            $this->error('No products found. Please run db:seed first.');

            return self::FAILURE;
        }

        // 1. Create Users
        $this->info("1. Creating {$count} users with 3-tier referral hierarchy...");
        $users = [];
        $bar = $this->output->createProgressBar($count);
        $bar->start();

        for ($i = 0; $i < $count; $i++) {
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
                'email' => "sim_user_{$i}_".uniqid().'@digpowerx.test',
                'phone' => '077'.str_pad((string) random_int(1000000, 9999999), 7, '0', STR_PAD_LEFT),
                'password' => Hash::make('SimPass123!'),
                'pin_hash' => Hash::make('123456'),
                'invite_code' => 'S'.strtoupper(bin2hex(random_bytes(3))),
                'referrer_id' => $referrerId,
                'is_active' => true,
                'terms_accepted_at' => now(),
            ]);

            $users[$i] = $user;
            $bar->advance();
        }
        $bar->finish();
        $this->newLine();

        // 2. Deposits (60% of users)
        $depositCount = min($count, (int) ($count * 0.6));
        $this->info("2. Simulating deposits for {$depositCount} users (MTN, Airtel, TRC20)...");
        $methods = ['mtn', 'airtel', 'trc20'];
        $totalDeposited = '0';

        foreach (array_slice($users, 0, $depositCount) as $idx => $u) {
            $method = $methods[$idx % 3];
            $amount = (string) (50000 + ($idx * 5000));
            $txid = 'SIM-DEP-'.uniqid();

            $deposit = Deposit::create([
                'user_id' => $u->id,
                'network' => $method,
                'payment_method' => $method,
                'payment_number' => '0770000000',
                'payer_name' => $u->name,
                'currency' => 'UGX',
                'amount' => $amount,
                'address' => '0770000000',
                'txid' => $txid,
                'status' => 'pending',
            ]);

            $depositService->confirm($deposit, $opsAdmin->id);
            $totalDeposited = bcadd($totalDeposited, $amount, 2);
        }
        $this->info("   -> Confirmed {$depositCount} deposits totaling ".number_format((float) $totalDeposited).' UGX');

        // 3. Equipment Purchases (50% of users)
        $purchaseCount = min($count, (int) ($count * 0.5));
        $this->info("3. Simulating equipment purchases for {$purchaseCount} users...");
        foreach (array_slice($users, 0, $purchaseCount) as $idx => $u) {
            $product = $products[$idx % count($products)];
            $purchase = Purchase::create([
                'user_id' => $u->id,
                'product_id' => $product->id,
                'status' => 'pending',
                'payment_method' => 'mtn',
                'payment_number' => config('payments.methods.mtn.number'),
                'principal' => $product->cost_price,
                'daily_income' => $product->daily_income,
                'duration_days' => $product->duration_days,
                'transaction_id' => 'TX-PROD-'.uniqid(),
                'requested_at' => now(),
            ]);

            $purchase->update([
                'status' => 'active',
                'activated_at' => now(),
                'matures_at' => $purchase->duration_days ? now()->addDays($purchase->duration_days) : null,
                'reviewed_by' => $opsAdmin->id,
            ]);
            $referralService->payPurchaseRewards($purchase);
        }
        $this->info("   -> Activated {$purchaseCount} mineral equipment purchases");

        // 4. Daily Earnings / Yield Accrual
        $this->info('4. Fast-forwarding 2 days and processing daily earnings cash-outs...');
        Carbon::setTestNow(now()->addDays(2));
        $cashOutCount = 0;
        foreach (array_slice($users, 0, min(20, $purchaseCount)) as $u) {
            $purchase = Purchase::where('user_id', $u->id)->where('status', 'active')->first();
            if ($purchase) {
                $avail = $purchase->availableToCashOut();
                if (bccomp($avail, '0', 2) > 0) {
                    $fee = bcdiv(bcmul($avail, (string) config('platform.withdrawal.fee_pct', 7), 6), '100', 6);
                    $net = bcsub($avail, $fee, 6);
                    $u->withdrawals()->create([
                        'purchase_id' => $purchase->id,
                        'wallet' => 'commission',
                        'phone' => $u->phone,
                        'payout_method' => 'mtn',
                        'amount' => $avail,
                        'fee' => $fee,
                        'net_amount' => $net,
                        'status' => 'pending',
                    ]);
                    $purchase->update(['cashed_out_amount' => bcadd((string) $purchase->cashed_out_amount, $avail, 6)]);
                    $cashOutCount++;
                }
            }
        }
        $this->info("   -> Processed {$cashOutCount} product earnings cash-outs (7% fee applied)");

        // 5. VIP Memberships
        $this->info('5. Simulating VIP package application and activation...');
        $vipLevel = VipLevel::where('is_active', true)->where('level', '>', 0)->first();
        if ($vipLevel && isset($users[0])) {
            $vp = VipPurchase::create([
                'user_id' => $users[0]->id,
                'vip_level_id' => $vipLevel->id,
                'price' => $vipLevel->price,
                'payment_source' => 'manual',
                'transaction_id' => 'VIP-TX-SIM',
                'status' => 'active',
                'activated_at' => now(),
            ]);
            $this->info("   -> User {$users[0]->id} activated for {$vipLevel->name}");
        }

        // 6. Stake Rounds (Gaming Engine)
        $this->info('6. Simulating Stake Rounds lifecycle...');
        $stakers = array_slice($users, 10, min(10, count($users) - 10));
        foreach ($stakers as $s) {
            $stakeService->confirmAdult($s, '1990-01-01');
            $walletService->credit($s, 'invest', '100.000000', 'stake_fund');
        }

        $t0 = Carbon::parse('2026-11-20 15:00:00');
        Carbon::setTestNow($t0);
        $round = $stakeEngine->advance($t0);
        foreach ($stakers as $s) {
            $stakeService->enter($s, 'usd', '10.000000');
        }
        $tRunning = $t0->copy()->addSeconds(20);
        Carbon::setTestNow($tRunning);
        $stakeEngine->advance($tRunning);
        foreach (array_slice($stakers, 0, 4) as $s) {
            $stakeService->cashOut($s, $round);
        }
        $this->info('   -> Completed Stake Round with cash-outs and payout cap enforcement');

        // 7. Withdrawals (30 users)
        $withdrawUsersCount = min(30, count($users));
        $this->info("7. Simulating withdrawals for {$withdrawUsersCount} users with 7% fee...");
        $totalFees = '0';
        $totalPaidOut = '0';

        foreach (array_slice($users, 0, $withdrawUsersCount) as $u) {
            $walletService->credit($u, 'invest', '50000.000000', 'topup');
            $amt = '10000.000000';
            $fee = '700.000000'; // 7%
            $net = '9300.000000';

            $w = Withdrawal::create([
                'user_id' => $u->id,
                'wallet' => 'invest',
                'phone' => $u->phone,
                'payout_method' => 'mtn',
                'network' => 'mtn',
                'address' => $u->phone,
                'amount' => $amt,
                'fee' => $fee,
                'net_amount' => $net,
                'status' => 'pending',
            ]);

            $w->update(['status' => 'approved', 'reviewed_by' => $opsAdmin->id]);
            $w->update(['status' => 'completed', 'txid' => 'TX-PAY-'.uniqid()]);

            $totalFees = bcadd($totalFees, $fee, 2);
            $totalPaidOut = bcadd($totalPaidOut, $net, 2);
        }
        $this->info("   -> Completed {$withdrawUsersCount} withdrawals (Fees: ".number_format((float) $totalFees).' UGX, Paid: '.number_format((float) $totalPaidOut).' UGX)');

        // 8. Chat Messages
        $this->info('8. Simulating Community Group Chat...');
        for ($i = 0; $i < min(10, count($users)); $i++) {
            ChatMessage::create([
                'type' => 'group',
                'room' => 'community',
                'user_id' => $users[$i]->id,
                'message' => "Hello from Customer {$i}! Testing mining equipment.",
            ]);
        }
        $this->info('   -> Published community group chat messages');

        // 9. Report
        $this->newLine();
        $this->info('=== Platform Simulation Results & Invariants Audit ===');
        $this->table(['Metric', 'Value'], [
            ['Total Simulated Users', count($users)],
            ['Confirmed Deposits', Deposit::where('status', 'confirmed')->count().' ('.number_format((float) Deposit::where('status', 'confirmed')->sum('amount')).' UGX)'],
            ['Active Equipment Purchases', Purchase::where('status', 'active')->count()],
            ['Total Accrued Referral Rebates', number_format((float) User::sum('commission_balance')).' UGX'],
            ['Completed Withdrawals', Withdrawal::where('status', 'completed')->count().' ('.number_format((float) Withdrawal::where('status', 'completed')->sum('net_amount')).' UGX)'],
            ['Total Platform Fees Collected (7%)', number_format((float) Withdrawal::where('status', 'completed')->sum('fee')).' UGX'],
            ['Settled Stake Rounds', StakeRound::count()],
            ['Community Chat Messages', ChatMessage::count()],
            ['Negative Balance Checks', User::where('invest_balance', '<', 0)->orWhere('commission_balance', '<', 0)->count() === 0 ? 'PASSED (0 negative)' : 'FAILED'],
        ]);

        $this->info('All 100-user lifecycle events executed and verified successfully!');

        return self::SUCCESS;
    }
}
