<?php

namespace App\Modules\StakeRounds\Console;

use App\Modules\StakeRounds\Services\RoundEngine;
use Illuminate\Console\Command;

class RunRounds extends Command
{
    protected $signature = 'stake:run {--once : Advance a single step and exit}';

    protected $description = 'Run the Stake Rounds engine (keep alive with supervisor/systemd)';

    public function handle(RoundEngine $engine): int
    {
        do {
            try {
                $round = $engine->advance();
                if ($this->option('once')) {
                    $this->info($round ? "Round {$round->id}: {$round->status}" : 'Engine paused/disabled');

                    return self::SUCCESS;
                }
            } catch (\Throwable $e) {
                if ($this->option('once')) {
                    throw $e;
                }
                report($e);
            }
            usleep(250_000);
        } while (true);
    }
}
