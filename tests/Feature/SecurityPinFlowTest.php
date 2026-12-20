<?php

namespace Tests\Feature;

use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Support\Facades\Hash;
use Laravel\Sanctum\Sanctum;
use Tests\TestCase;

class SecurityPinFlowTest extends TestCase
{
    use RefreshDatabase;

    public function test_initial_pin_setup_requires_matching_confirmation_and_valid_password(): void
    {
        $user = User::factory()->create([
            'is_active' => true,
            'password' => 'secret1234',
            'pin_hash' => null,
        ]);
        Sanctum::actingAs($user);

        $this->postJson('/api/account/pin', [
            'new_pin' => '123456',
            'new_pin_confirmation' => '654321',
            'password' => 'secret1234',
        ])
            ->assertStatus(422)
            ->assertJsonValidationErrors(['new_pin']);

        $this->postJson('/api/account/pin', [
            'new_pin' => '123456',
            'new_pin_confirmation' => '123456',
            'password' => 'wrong-pass',
        ])
            ->assertStatus(422)
            ->assertJsonValidationErrors(['password']);

        $this->postJson('/api/account/pin', [
            'new_pin' => '123456',
            'new_pin_confirmation' => '123456',
            'password' => 'secret1234',
        ])
            ->assertOk()
            ->assertJsonPath('message', 'Security PIN saved');

        $user->refresh();
        $this->assertTrue(Hash::check('123456', (string) $user->pin_hash));
    }

    public function test_changing_existing_pin_validates_current_pin_new_pin_confirmation_and_password(): void
    {
        $user = User::factory()->create([
            'is_active' => true,
            'password' => 'secret1234',
            'pin_hash' => Hash::make('111111'),
        ]);
        Sanctum::actingAs($user);

        $this->postJson('/api/account/pin', [
            'current_pin' => '999999',
            'new_pin' => '222222',
            'new_pin_confirmation' => '222222',
            'password' => 'secret1234',
        ])
            ->assertStatus(422);

        $this->postJson('/api/account/pin', [
            'current_pin' => '111111',
            'new_pin' => '222222',
            'new_pin_confirmation' => '333333',
            'password' => 'secret1234',
        ])
            ->assertStatus(422)
            ->assertJsonValidationErrors(['new_pin']);

        $this->postJson('/api/account/pin', [
            'current_pin' => '111111',
            'new_pin' => '222222',
            'new_pin_confirmation' => '222222',
            'password' => 'secret1234',
        ])
            ->assertOk()
            ->assertJsonPath('message', 'Security PIN saved');

        $user->refresh();
        $this->assertFalse(Hash::check('111111', (string) $user->pin_hash));
        $this->assertTrue(Hash::check('222222', (string) $user->pin_hash));
    }
}
