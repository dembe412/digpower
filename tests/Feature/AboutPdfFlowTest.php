<?php

namespace Tests\Feature;

use App\Models\User;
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
}
