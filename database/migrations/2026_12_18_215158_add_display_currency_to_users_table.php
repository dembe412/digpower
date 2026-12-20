<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    /**
     * Run the migrations.
     */
    public function up(): void
    {
        Schema::table('users', function (Blueprint $table) {
            $table->string('display_currency', 3)->nullable();
        });

        Schema::table('deposits', function (Blueprint $table) {
            $table->string('submitted_currency', 10)->nullable();
            $table->decimal('submitted_amount', 18, 6)->nullable();
            $table->decimal('exchange_rate', 18, 6)->nullable();
        });

        Schema::table('withdrawals', function (Blueprint $table) {
            $table->string('payout_currency', 10)->nullable();
            $table->decimal('payout_amount', 18, 6)->nullable();
            $table->decimal('exchange_rate', 18, 6)->nullable();
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::table('withdrawals', function (Blueprint $table) {
            $table->dropColumn(['payout_currency', 'payout_amount', 'exchange_rate']);
        });

        Schema::table('deposits', function (Blueprint $table) {
            $table->dropColumn(['submitted_currency', 'submitted_amount', 'exchange_rate']);
        });

        Schema::table('users', function (Blueprint $table) {
            $table->dropColumn('display_currency');
        });
    }
};
