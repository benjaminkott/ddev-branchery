<?php

declare(strict_types=1);

namespace App\Tests\Fake;

use App\CommandResult;
use App\Web\WebContainer;
use Symfony\Component\Process\Process;

/**
 * A web container in which git is real and nothing else is there: whether two
 * commits carry the same patch is git's answer, and one written down by a test
 * would only repeat the test.
 */
final class GitContainer implements WebContainer
{
    public function identity(): string
    {
        return '';
    }

    public function listen(?\Closure $sink): void
    {
    }

    /**
     * @param list<string>          $command
     * @param array<string, string> $environment
     */
    public function run(array $command, ?string $workingDirectory = null, bool $stream = false, array $environment = []): CommandResult
    {
        if (!\in_array($command[0], ['git', 'bash'], true)) {
            return new CommandResult(0, '');
        }
        $process = new Process($command, $workingDirectory, $environment);
        $process->run();

        return new CommandResult($process->getExitCode() ?? 1, trim($process->getOutput()), trim($process->getErrorOutput()));
    }
}
