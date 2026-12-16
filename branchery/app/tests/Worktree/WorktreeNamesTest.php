<?php

declare(strict_types=1);

namespace App\Tests\Worktree;

use App\Config\Recipes;
use App\Jobs\Locks;
use App\Kept;
use App\ManagedFiles;
use App\Project;
use App\Tests\Fake\Assembled;
use App\Tests\Fake\RecordingContainer;
use App\Web\DatabaseServer;
use App\Web\Runtimes;
use App\Worktree\Editors;
use App\Worktree\NodeVersions;
use App\Worktree\PhpVersions;
use App\Worktree\VersionMap;
use App\Worktree\Worktrees;
use PHPUnit\Framework\Attributes\CoversClass;
use PHPUnit\Framework\TestCase;
use Symfony\Component\Filesystem\Filesystem;

/**
 * Which directories under worktrees/ are worktrees.
 *
 * "." and ".." are directories there too, and the second is the project. An
 * existence check that only asked the filesystem said yes to both, and every
 * operation that trusted it was one step from working on the whole checkout.
 */
#[CoversClass(Worktrees::class)]
final class WorktreeNamesTest extends TestCase
{
    private string $root;

    protected function setUp(): void
    {
        $this->root = sys_get_temp_dir() . '/branchery-exists-' . bin2hex(random_bytes(4));
        (new Filesystem())->mkdir($this->root . '/.worktrees/my-fix');
    }

    protected function tearDown(): void
    {
        (new Filesystem())->remove($this->root);
    }

    private function worktrees(): Worktrees
    {
        $project = new Project($this->root, '/home/dev/blog', 'blog', '.worktrees');
        $web = new RecordingContainer();
        $files = new ManagedFiles((int) getmyuid(), (int) getmygid());
        $locks = new Locks($project, $files);

        return new Worktrees(
            $project,
            $files,
            new PhpVersions($project, $web, new VersionMap($project->stateDirectory() . '/php.map', $files, $locks), new Runtimes($web, new Kept($project, $files, 'runtimes')), $locks),
            new NodeVersions($web, new VersionMap($project->stateDirectory() . '/node.map', $files, $locks), new Runtimes($web, new Kept($project, $files, 'runtimes'))),
            Assembled::git($project, $web, $locks),
            new DatabaseServer($web),
            new Recipes($this->root, \dirname(__DIR__, 2) . '/defaults'),
            new Editors($project, ''),
        );
    }

    public function testAWorktreeThatIsThereExists(): void
    {
        self::assertTrue($this->worktrees()->exists('my-fix'));
        self::assertFalse($this->worktrees()->exists('other'));
    }

    public function testTheProjectAndTheDirectoryOfWorktreesAreNotWorktrees(): void
    {
        self::assertDirectoryExists($this->root . '/.worktrees/..');

        self::assertFalse($this->worktrees()->exists('..'));
        self::assertFalse($this->worktrees()->exists('.'));
        self::assertFalse($this->worktrees()->exists(''));
        self::assertFalse($this->worktrees()->exists('../.worktrees/my-fix'));
    }
}
