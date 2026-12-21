<?php

namespace App\Modules\StakeRounds\Adapters;

use App\Modules\StakeRounds\Contracts\WalletGateway;
use App\Services\WalletService;
use Illuminate\Database\Eloquent\Model;

/** Adapter for this reference platform's WalletService. Replace with one for your own wallet code. */
class PlatformWalletGateway implements WalletGateway
{
    public function __construct(private WalletService $wallet) {}

    public function spendable($user, string $wallet): string
    {
        if ($wallet === 'invest') {
            $invest = bcadd('0', (string) ($user->invest_balance ?? '0'), 6);

            return bcadd($invest, $this->wallet->totalCommission($user), 6);
        }

        if ($wallet === 'commission') {
            return $this->wallet->totalCommission($user);
        }

        return $this->wallet->withdrawable($user, $wallet);
    }

    public function debit($user, string $wallet, string $amount, string $type, ?Model $ref = null, array $meta = []): mixed
    {
        if ($wallet === 'invest' && $type === 'stake') {
            $investAvail = bcadd('0', (string) ($user->invest_balance ?? '0'), 6);
            if (bccomp($investAvail, $amount, 6) >= 0) {
                return $this->wallet->debit($user, 'invest', $amount, $type, $ref, $meta);
            }

            $fromInvest = bccomp($investAvail, '0', 6) > 0 ? $investAvail : '0.000000';
            $fromCommission = bcsub($amount, $fromInvest, 6);
            $tx = null;

            if (bccomp($fromInvest, '0', 6) > 0) {
                $tx = $this->wallet->debit($user, 'invest', $fromInvest, $type, $ref, $meta + ['split' => 'invest']);
            }
            if (bccomp($fromCommission, '0', 6) > 0) {
                $this->wallet->pullProductEarningsToCommission($user, $fromCommission);
                $tx = $this->wallet->debit($user, 'commission', $fromCommission, $type, $ref, $meta + ['split' => 'commission']);
            }

            return $tx;
        }

        return $this->wallet->debit($user, $wallet, $amount, $type, $ref, $meta);
    }

    public function credit($user, string $wallet, string $amount, string $type, ?Model $ref = null, array $meta = []): mixed
    {
        return $this->wallet->credit($user, $wallet, $amount, $type, $ref, $meta);
    }
}
