<?php

declare(strict_types=1);

namespace App\Model;

/**
 * A worktree of the repository that Branchery did not make and does not manage.
 * Whether its directory is still there is not said: the container sees the
 * project and nothing beside it, so it cannot know.
 */
final readonly class ForeignWorktree implements \JsonSerializable
{
    public function __construct(
        public string $path,
        /** Null where the checkout is on no branch. */
        public ?string $branch = null,
        /**
         * What the branch stands on.
         *
         * @var ?array{sha: string, subject: string}
         */
        public ?array $tip = null,
    ) {
    }

    /** @return array<string, mixed> */
    public function jsonSerialize(): array
    {
        return [
            'path' => $this->path,
            'branch' => $this->branch,
            'tip' => $this->tip,
        ];
    }
}
