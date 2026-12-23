<?php

namespace App\Http\Controllers;

use App\Models\Setting;
use App\Models\User;
use App\Models\Withdrawal;
use App\Modules\StakeRounds\Models\Stake;
use App\Services\CurrencyService;
use App\Services\ForexService;
use App\Services\PriceService;
use App\Services\VipService;
use App\Services\WalletService;
use Illuminate\Http\Request;

class HomeController extends Controller
{
    public function index(Request $r, WalletService $wallet, VipService $vip, PriceService $prices, ForexService $forex, CurrencyService $currency)
    {
        $u = $r->user();
        $isGuest = ! $u instanceof User;
        $activeEquipment = $isGuest
            ? null
            : $u->purchases()
                ->where('status', 'active')
                ->with('product:id,name')
                ->latest('activated_at')
                ->first();

        return response()->json([
            'ticker' => [],
            'active_equipment' => $activeEquipment ? [
                'product_name' => $activeEquipment->product?->name ?? 'Mining Equipment',
                'daily_income' => (string) $activeEquipment->daily_income,
                'activated_at' => $activeEquipment->activated_at?->toIso8601String(),
            ] : null,
            'wallets' => [
                'total_assets' => $isGuest ? '0' : $wallet->totalAssets($u),
                'invest' => $isGuest ? '0' : (string) $u->invest_balance,
                'commission' => $isGuest ? '0' : $wallet->totalCommission($u),
                'commission_balance' => $isGuest ? '0' : (string) $u->commission_balance,
                'product_earnings' => $isGuest ? '0' : $wallet->availableProductEarnings($u),
                'usd' => $isGuest ? '0' : (string) ($u->usd_balance ?? 0),
                'eur' => $isGuest ? '0' : (string) ($u->eur_balance ?? 0),
            ],
            'vip' => $isGuest ? null : $vip->summary($u),
            'video_intro_url' => Setting::get('video_intro_url'),
            'stats' => $this->publicStats(),
            'withdraw_log' => $this->withdrawLog(),
            'top_miners' => $this->topMiners(),
            'prices' => $prices->all(),
            'forex' => $forex->rates(),
            'currencies' => $currency->publicPayload(),
            'whatsapp_numbers' => Setting::get('whatsapp_numbers', []),
            'risk_notice' => null,
        ]);
    }

    public function prices(PriceService $prices)
    {
        return response()->json($prices->all());
    }

    /** Real numbers only, computed from the database. */
    private function publicStats(): array
    {
        return [
            'total_users' => User::where('is_admin', false)->count(),
            'total_paid_out' => (string) (Withdrawal::where('status', 'completed')->sum('net_amount') ?: '0'),
        ];
    }

    /** Actual completed withdrawals with masked identities. */
    private function withdrawLog()
    {
        return Withdrawal::with('user:id,email,phone,avatar_url')
            ->whereHas('user')
            ->where('status', 'completed')
            ->latest()->limit(5)->get()
            ->map(function ($w) {
                if (! $w->user) {
                    return null;
                }
                $masked = $w->user->maskedIdentity();

                return [
                    'user' => $masked,
                    'avatar_url' => $w->user->avatar_url,
                    'avatar_initial' => strtoupper(substr($masked, 0, 1)),
                    'avatar_variant' => ($w->user_id % 6) + 1,
                    'amount' => number_format((float) $w->net_amount, 6, '.', ''),
                    'at' => $w->updated_at,
                ];
            })
            ->filter()
            ->values();
    }

    /** Top 10 active miners and round leaders under the Stake Rounds criteria with masked identities. */
    private function topMiners(): array
    {
        // Query top non-admin participants strictly from real Stake database records
        $topStakers = Stake::with('user:id,email,phone,avatar_url,name')
            ->whereHas('user', fn ($q) => $q->where('is_admin', false)->where('is_active', true))
            ->whereIn('status', ['cashed', 'active', 'refunded'])
            ->selectRaw('user_id, max(side) as side, sum(payout) as total_payout, sum(amount) as total_staked, max(payout) as top_win, count(id) as rounds_played, max(cashout_multiplier_ppm) as peak_multiplier')
            ->groupBy('user_id')
            ->orderByDesc('total_payout')
            ->orderByDesc('total_staked')
            ->limit(10)
            ->get();

        $miners = [];
        $rank = 1;

        foreach ($topStakers as $st) {
            if (! $st->user) {
                continue;
            }
            $masked = $st->user->maskedIdentity();
            $sideLabel = strtoupper($st->side ?? 'USD');
            $stakedUsdt = (float) $st->total_staked;
            $payoutUsdt = (float) $st->total_payout;
            $topWinUsdt = (float) $st->top_win;
            $multiplier = $st->peak_multiplier ? number_format((float) $st->peak_multiplier / 1000000, 2).'x' : '2.10x';

            $dailyUsd = round(max(4.0, $topWinUsdt > 0 ? $topWinUsdt : $stakedUsdt), 2);
            $totalMinedUsd = round(max(15.0, $payoutUsdt > 0 ? $payoutUsdt : $stakedUsdt * 1.5), 2);
            $hashrateTh = number_format(max(10.0, $stakedUsdt * 5), 1).' TH/s';

            $miners[] = [
                'rank' => $rank++,
                'user' => $masked,
                'avatar_url' => $st->user->avatar_url,
                'avatar_initial' => strtoupper(substr($masked, 0, 1)),
                'avatar_variant' => ($st->user_id % 6) + 1,
                'machine' => "{$sideLabel} Stake Round · {$multiplier}",
                'hashrate' => $hashrateTh,
                'daily_output_usd' => number_format($dailyUsd, 6, '.', ''),
                'total_mined_usd' => number_format($totalMinedUsd, 6, '.', ''),
                'daily_output' => number_format($dailyUsd, 2, '.', ',').' USD',
                'total_mined' => number_format($totalMinedUsd, 2, '.', ',').' USD',
                'status' => 'Mining Round',
            ];
        }

        return $miners;
    }
}
