<?php

declare(strict_types=1);

namespace App;

use Symfony\Component\Filesystem\Exception\IOException;

/**
 * An answer that took a while, kept for the next process that asks.
 *
 * Each is written with what it depends on, and whoever reads it compares that:
 * nothing here knows when an answer is over. Losing one only costs the asking,
 * so a file that cannot be read or written is never an error.
 */
final readonly class Kept
{
    public function __construct(
        private Project $project,
        private ManagedFiles $files,
        private string $name,
    ) {
    }

    /** @return array<array-key, mixed> */
    public function read(): array
    {
        $data = json_decode((string) @file_get_contents($this->file()), true);

        return \is_array($data) ? $data : [];
    }

    /** @param array<array-key, mixed> $data */
    public function write(array $data): void
    {
        try {
            $this->files->ensureIgnoredDirectory($this->project->stateDirectory());
            $this->files->write($this->file(), json_encode($data, JSON_THROW_ON_ERROR | JSON_UNESCAPED_SLASHES) . "\n");
        } catch (IOException|\JsonException) {
            return;
        }
    }

    private function file(): string
    {
        return $this->project->stateDirectory() . '/cache/' . $this->name . '.json';
    }
}
