<?php

namespace App\Http\Controllers;

use App\Models\Announcement;
use App\Models\Faq;
use App\Models\Setting;
use App\Models\SupportTicket;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Storage;

class ContentController extends Controller
{
    public function faqs()
    {
        return Faq::where('is_active', true)->orderBy('sort')->get();
    }

    public function about()
    {
        $about = Setting::get('about');
        $pdf = Setting::get('about_pdf');
        $hasPdf = is_array($pdf) && ! empty($pdf['path']) && Storage::disk('public')->exists($pdf['path']);

        return response()->json([
            'text' => is_string($about) ? $about : ($about['text'] ?? $about['description'] ?? null),
            'pdf_name' => $hasPdf ? ($pdf['name'] ?? 'DigiPowerX-Guide.pdf') : null,
            'download_url' => $hasPdf ? '/api/about/pdf' : null,
        ]);
    }

    public function aboutPdf()
    {
        $pdf = Setting::get('about_pdf');
        abort_unless(is_array($pdf) && ! empty($pdf['path']) && Storage::disk('public')->exists($pdf['path']), 404, 'About PDF not found.');

        return Storage::disk('public')->download(
            $pdf['path'],
            $pdf['name'] ?? 'DigiPowerX-Guide.pdf',
            ['Content-Type' => 'application/pdf']
        );
    }

    public function events()
    {
        return Announcement::live()->whereIn('kind', ['event', 'notice'])->latest()->get();
    }

    public function app()
    {
        return response()->json(['download_url' => Setting::get('app_download_url')]);
    }

    public function supportContact()
    {
        return response()->json(Setting::get('support_contact'));
    }

    public function tickets(Request $r)
    {
        return SupportTicket::where('user_id', $r->user()->id)->latest()->paginate(20);
    }

    public function createTicket(Request $r)
    {
        $d = $r->validate(['subject' => 'required|string|max:150', 'body' => 'required|string|max:4000']);
        $t = SupportTicket::create(['user_id' => $r->user()->id, 'subject' => $d['subject']]);
        $t->messages()->create(['user_id' => $r->user()->id, 'body' => $d['body']]);

        return response()->json($t->load('messages'), 201);
    }

    public function showTicket(Request $r, SupportTicket $ticket)
    {
        abort_unless($ticket->user_id === $r->user()->id, 404);

        return $ticket->load('messages');
    }

    public function replyTicket(Request $r, SupportTicket $ticket)
    {
        abort_unless($ticket->user_id === $r->user()->id && $ticket->status !== 'closed', 404);
        $d = $r->validate(['body' => 'required|string|max:4000']);
        $ticket->messages()->create(['user_id' => $r->user()->id, 'body' => $d['body']]);
        $ticket->update(['status' => 'open']);

        return response()->json($ticket->load('messages'));
    }
}
