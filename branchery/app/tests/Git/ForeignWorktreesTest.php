<?php

declare(strict_types=1);

namespace App\Tests\Git;

use App\Container;
use App\Git\Facts;
use App\Git\Repository;
use App\Project;
use App\Tests\Fake\GitContainer;
use App\Tests\Fake\Ports;
use PHPUnit\Framework\Attributes\CoversClass;
use PHPUnit\Framework\TestCase;
use Symfony\Component\Filesystem\Filesystem;
use Symfony\Component\Process\Process;

/**
 * Worktrees of the repository that stand beside the project, in a git that is
 * really there. The web container does not see them, which looks to git exactly
 * like a directory that was deleted -- and so that is how they are made here.
 */
#[CoversClass(Repository::class)]
#[CoversClass(Facts::class)]
final class ForeignWorktreesTest extends TestCase
{
    private string $base;
    private string $root;
    private Container $container;

    protected function setUp(): void
    {
        $this->base = (string) realpath(sys_get_temp_dir()) . '/branchery-foreign-' . bin2hex(random_bytes(4));
        $this->root = $this->base . '/blog';
        (new Filesystem())->mkdir($this->root);
        $this->git('init', '--quiet', '--initial-branch=main', '.');
        $this->git('commit', '--quiet', '--allow-empty', '-m', 'Start');
        $this->git('branch', 'held');
        $this->git('branch', 'free');
        $this->git('worktree', 'add', '--quiet', $this->base . '/outside', 'held');
        (new Filesystem())->remove($this->base . '/outside');

        $project = new Project(
            projectRoot: $this->root,
            hostProjectRoot: $this->root,
            projectName: 'blog',
            worktrees: '.worktrees',
            domain: 'ddev.site',
            hostnames: ['blog.ddev.site'],
        );
        $this->container = Container::around($project, new GitContainer(), new Ports(), [
            'BRANCHERY_UID' => (string) getmyuid(),
            'BRANCHERY_GID' => (string) getmygid(),
        ]);
    }

    protected function tearDown(): void
    {
        (new Filesystem())->remove($this->base);
    }

    public function testNeitherAddingNorRemovingOneDropsAnother(): void
    {
        $git = $this->container->git();

        self::assertTrue($git->addExistingBranch('mine', 'free')->isSuccessful());
        self::assertContains($this->base . '/outside', $this->listed());

        self::assertTrue($git->removeWorktree('mine')->isSuccessful());
        $git->forgetWorktree('mine');
        self::assertSame([$this->root, $this->base . '/outside'], $this->listed());
    }

    /** Deleted by hand, it would hold its path and its branch against the next one. */
    public function testOneMadeHereAndDeletedByHandMakesRoom(): void
    {
        $git = $this->container->git();
        $git->addExistingBranch('mine', 'free');
        (new Filesystem())->remove($this->root . '/.worktrees/mine');

        self::assertTrue($git->addExistingBranch('other', 'free')->isSuccessful());
        self::assertSame([$this->root, $this->root . '/.worktrees/other', $this->base . '/outside'], $this->listed());
    }

    public function testALockedOneIsForgottenOnceItsDirectoryIsGone(): void
    {
        $git = $this->container->git();
        $git->addExistingBranch('mine', 'free');
        $this->git('worktree', 'lock', '.worktrees/mine');

        $git->forgetWorktree('mine');
        self::assertContains($this->root . '/.worktrees/mine', $this->listed(), 'it is still there');

        (new Filesystem())->remove($this->root . '/.worktrees/mine');
        $git->forgetWorktree('mine');
        self::assertNotContains($this->root . '/.worktrees/mine', $this->listed());
    }

    /** git tidies after a fetch, and what it calls tidying drops worktrees it cannot find. */
    public function testAFetchThatTidiesTheRepositoryKeepsThem(): void
    {
        $this->git('init', '--quiet', '--bare', $this->base . '/remote');
        $this->git('remote', 'add', 'origin', $this->base . '/remote');
        foreach (['one', 'two', 'three'] as $message) {
            $this->git('commit', '--quiet', '--allow-empty', '-m', $message);
            $this->git('repack', '--quiet');
        }
        // Only now: a commit tidies as well.
        $this->git('config', 'gc.autoDetach', 'false');
        $this->git('config', 'gc.autoPackLimit', '1');
        $this->git('config', 'gc.worktreePruneExpire', 'now');

        self::assertTrue($this->container->git()->fetch('origin')->isSuccessful());

        self::assertCount(1, glob($this->root . '/.git/objects/pack/*.pack') ?: [], 'nothing was tidied, so nothing was shown');
        self::assertContains($this->base . '/outside', $this->listed());
    }

    public function testItIsShownAndItsBranchIsNotOffered(): void
    {
        $this->container->git()->addExistingBranch('mine', 'free');
        $this->git('worktree', 'add', '--quiet', '--detach', 'inside/detached');

        $foreign = $this->container->worktrees()->foreign();

        self::assertSame(
            [[$this->root . '/inside/detached', null, null], [$this->base . '/outside', 'held', 'Start']],
            array_map(static fn ($worktree): array => [$worktree->path, $worktree->branch, $worktree->tip['subject'] ?? null], $foreign),
        );
        self::assertSame(['mine'], $this->container->worktrees()->names());
        self::assertSame([], $this->container->worktrees()->availableBranches());
        self::assertSame($this->base . '/outside', $this->container->worktrees()->foreignPathOf('held'));
        self::assertNull($this->container->worktrees()->foreignPathOf('free'));
    }

    /** @return list<string> */
    private function listed(): array
    {
        preg_match_all('/^worktree (.*)$/m', $this->git('worktree', 'list', '--porcelain'), $found);

        return $found[1];
    }

    private function git(string ...$arguments): string
    {
        $process = new Process(['git', ...array_values($arguments)], $this->root, [
            'GIT_AUTHOR_NAME' => 'A Developer',
            'GIT_AUTHOR_EMAIL' => 'developer@example.com',
            'GIT_COMMITTER_NAME' => 'A Developer',
            'GIT_COMMITTER_EMAIL' => 'developer@example.com',
        ]);

        return trim($process->mustRun()->getOutput());
    }
}
