<?php

namespace Tests\Feature;

use App\Models\User;
use App\Models\VipLevel;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Http\UploadedFile;
use Illuminate\Support\Facades\Storage;
use Laravel\Sanctum\Sanctum;
use Tests\TestCase;

class AboutPdfFlowTest extends TestCase
{
    use RefreshDatabase;

    public function test_admin_can_upload_about_pdf_and_users_can_download_it(): void
    {
        Storage::fake('public');

        $member = User::factory()->create(['is_active' => true, 'is_admin' => false]);
        $opsAdmin = User::factory()->create([
            'is_active' => true,
            'is_admin' => true,
            'admin_role' => 'admin',
        ]);

        Sanctum::actingAs($member);
        $this->postJson('/api/admin/about/pdf', [
            'pdf' => UploadedFile::fake()->create('guide.pdf', 50, 'application/pdf'),
        ])->assertForbidden();

        Sanctum::actingAs($opsAdmin);
        $this->post('/api/admin/about/pdf', [
            'pdf' => UploadedFile::fake()->create('digipowerx-system.pdf', 120, 'application/pdf'),
            'text' => 'Official DigiPowerX platform guide.',
        ], ['Accept' => 'application/json'])
            ->assertOk()
            ->assertJsonPath('pdf_name', 'digipowerx-system.pdf')
            ->assertJsonPath('download_url', '/api/about/pdf');

        $this->getJson('/api/about')
            ->assertOk()
            ->assertJsonPath('pdf_name', 'digipowerx-system.pdf')
            ->assertJsonPath('download_url', '/api/about/pdf')
            ->assertJsonPath('text', 'Official DigiPowerX platform guide.');

        $download = $this->get('/api/about/pdf');
        $download->assertOk();
        $this->assertStringContainsString('application/pdf', (string) $download->headers->get('Content-Type'));
        $this->assertStringContainsString('digipowerx-system.pdf', (string) $download->headers->get('Content-Disposition'));
    }

    public function test_admin_can_publish_event_with_image_and_delete_it(): void
    {
        Storage::fake('public');

        $opsAdmin = User::factory()->create([
            'is_active' => true,
            'is_admin' => true,
            'admin_role' => 'admin',
        ]);

        Sanctum::actingAs($opsAdmin);
        $res = $this->post('/api/admin/announcements', [
            'title' => 'Weekend Mining Bonus',
            'body' => 'Special bonus rates live now.',
            'kind' => 'event',
            'is_active' => 1,
            'image' => UploadedFile::fake()->image('event-banner.png'),
        ], ['Accept' => 'application/json'])->assertCreated();

        $id = $res->json('id');
        $imagePath = $res->json('image_path');
        $this->assertStringContainsString('/storage/announcements/', $imagePath);

        $this->getJson('/api/events')
            ->assertOk()
            ->assertJsonFragment(['title' => 'Weekend Mining Bonus', 'image_path' => $imagePath]);

        $this->deleteJson("/api/admin/announcements/{$id}")->assertNoContent();
        $this->assertDatabaseMissing('announcements', ['id' => $id]);
    }

    public function test_operations_admin_can_update_whatsapp_numbers_and_home_exposes_them(): void
    {
        VipLevel::firstOrCreate(['level' => 0], ['name' => 'LV0', 'min_deposit' => 0]);
        $member = User::factory()->create(['is_active' => true, 'is_admin' => false]);
        $opsAdmin = User::factory()->create([
            'is_active' => true,
            'is_admin' => true,
            'admin_role' => 'admin',
        ]);

        Sanctum::actingAs($member);
        $this->putJson('/api/admin/whatsapp', ['numbers' => '+256700111222'])->assertForbidden();

        Sanctum::actingAs($opsAdmin);
        $this->putJson('/api/admin/whatsapp', ['numbers' => "+256700111222\n+256750333444"])
            ->assertOk()
            ->assertJsonPath('numbers', ['+256700111222', '+256750333444']);

        $this->getJson('/api/home-public')
            ->assertOk()
            ->assertJsonPath('whatsapp_numbers', ['+256700111222', '+256750333444']);
    }
}
