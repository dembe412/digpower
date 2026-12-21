<?php

namespace Tests\Feature;

use App\Models\ChatMessage;
use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Laravel\Sanctum\Sanctum;
use Tests\TestCase;

class GroupChatClearTest extends TestCase
{
    use RefreshDatabase;

    public function test_non_admin_cannot_clear_group_chat_and_admin_can_clear_only_group_messages(): void
    {
        $member = User::factory()->create(['is_active' => true, 'is_admin' => false]);
        $admin = User::factory()->create(['is_active' => true, 'is_admin' => true, 'admin_role' => 'admin']);

        ChatMessage::create(['user_id' => $member->id, 'type' => 'group', 'body' => 'Hello group 1']);
        ChatMessage::create(['user_id' => $admin->id, 'type' => 'group', 'body' => 'Hello group 2']);
        ChatMessage::create(['user_id' => $member->id, 'target_user_id' => $member->id, 'type' => 'private', 'body' => 'Private support msg']);

        Sanctum::actingAs($member);
        $this->deleteJson('/api/chat/group')->assertForbidden();
        $this->assertSame(2, ChatMessage::where('type', 'group')->count());

        Sanctum::actingAs($admin);
        $this->deleteJson('/api/chat/group')
            ->assertOk()
            ->assertJsonPath('message', 'Group chat cleared.')
            ->assertJsonPath('deleted', 2);

        $this->assertSame(0, ChatMessage::where('type', 'group')->count());
        $this->assertSame(1, ChatMessage::where('type', 'private')->count());
    }
}
