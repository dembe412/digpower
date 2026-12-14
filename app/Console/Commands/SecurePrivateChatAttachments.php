<?php

namespace App\Console\Commands;

use App\Models\ChatMessage;
use Illuminate\Console\Attributes\Description;
use Illuminate\Console\Attributes\Signature;
use Illuminate\Console\Command;
use Illuminate\Support\Facades\Storage;

#[Signature('chat:secure-private-attachments')]
#[Description('Move existing private chat attachments from public to private storage')]
class SecurePrivateChatAttachments extends Command
{
    public function handle(): int
    {
        $publicDisk = Storage::disk('public');
        $privateDisk = Storage::disk('local');
        $migrated = 0;
        $failures = 0;

        ChatMessage::query()
            ->where('type', 'private')
            ->whereNotNull('image_url')
            ->orderBy('id')
            ->chunkById(100, function ($messages) use ($publicDisk, $privateDisk, &$migrated, &$failures): void {
                foreach ($messages as $message) {
                    if (str_starts_with((string) $message->image_url, 'private:')) {
                        continue;
                    }

                    $urlPath = parse_url($message->image_url, PHP_URL_PATH);
                    $urlPrefix = '/storage/chat_attachments/';
                    if (! is_string($urlPath) || ! str_starts_with($urlPath, $urlPrefix)) {
                        continue;
                    }

                    $filename = basename($urlPath);
                    if ($filename === '' || $filename === '.' || $filename === '..') {
                        $this->error("Invalid attachment path for chat message {$message->id}.");
                        $failures++;

                        continue;
                    }

                    $sourcePath = 'chat_attachments/'.$filename;
                    $targetPath = 'chat_attachments/private/'.$filename;

                    if ($publicDisk->exists($sourcePath)) {
                        $contents = $publicDisk->get($sourcePath);
                        if (! is_string($contents) || ! $privateDisk->put($targetPath, $contents)) {
                            $this->error("Unable to copy attachment for chat message {$message->id}.");
                            $failures++;

                            continue;
                        }

                        if (! $publicDisk->delete($sourcePath) && $publicDisk->exists($sourcePath)) {
                            $this->error("Unable to remove public attachment for chat message {$message->id}.");
                            $failures++;

                            continue;
                        }
                    } elseif (! $privateDisk->exists($targetPath)) {
                        $this->error("Attachment file is missing for chat message {$message->id}.");
                        $failures++;

                        continue;
                    }

                    $message->image_url = 'private:'.$targetPath;
                    $message->saveOrFail();
                    $migrated++;
                }
            });

        $this->info("Secured {$migrated} private chat attachment(s).");

        return $failures === 0 ? self::SUCCESS : self::FAILURE;
    }
}
