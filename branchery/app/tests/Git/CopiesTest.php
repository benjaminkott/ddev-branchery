<?php

declare(strict_types=1);

namespace App\Tests\Git;

use App\Container;
use App\Git\Copies;
use App\Git\GitOutput;
use App\Jobs\StepReporter;
use App\Project;
use App\Tests\Fake\GitContainer;
use App\Tests\Fake\Ports;
use PHPUnit\Framework\Attributes\CoversClass;
use PHPUnit\Framework\Attributes\DataProvider;
use PHPUnit\Framework\TestCase;
use Symfony\Component\Filesystem\Filesystem;
use Symfony\Component\Process\Process;

/**
 * Work that arrived under another hash, in a repository that is really there.
 *
 * What is called merged is offered for removal with its box ticked, so most of
 * this is about what must not be: a patch that only looks alike, a backport the
 * trunk has and its own branch has not, and a release branch, whose commits are
 * all on the trunk by the nature of one.
 */
#[CoversClass(Copies::class)]
#[CoversClass(GitOutput::class)]
final class CopiesTest extends TestCase
{
    private string $root;
    private Container $container;
    private int $clock = 1750000000;

    protected function setUp(): void
    {
        $this->root = sys_get_temp_dir() . '/branchery-copies-' . bin2hex(random_bytes(4));
        (new Filesystem())->mkdir($this->root . '/remote');
        $this->git('remote', 'init', '--quiet', '--bare', '--initial-branch=main', '.');
        $this->git('', 'init', '--quiet', '--initial-branch=main', '.');
        $this->git('', 'remote', 'add', 'origin', $this->root . '/remote');
        file_put_contents($this->root . '/.git/info/exclude', "/remote\n/.worktrees\n/.ddev\n");
        $this->commit('', 'shared.txt', "one\ntwo\nthree\n", 'Start');
        $this->git('', 'branch', 'release');
        $this->git('', 'push', '--quiet', 'origin', 'main', 'release');
        $this->git('', 'remote', 'set-head', 'origin', 'main');
        $this->git('', 'branch', '-D', 'release');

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
        (new Filesystem())->remove($this->root);
    }

    public function testWorkPickedOntoTheBranchItWasCutFromIsMerged(): void
    {
        $this->fork('fix', 'origin/release');
        $commit = $this->commit('fix', 'fix.txt', "fixed\n", 'Fix');
        self::assertFalse($this->merged('fix'), 'it is on no other branch yet');

        $this->pick('release', $commit);

        self::assertTrue($this->merged('fix'));
        self::assertSame(0, $this->container->git()->orphanedBy('fix', 'fix'));
    }

    /** A branch added as it stood has nothing written down, and the nearest base is asked. */
    public function testWithoutARecordTheNearestBaseIsAsked(): void
    {
        $this->onRemote('release', function (): void {
            $this->commit('taking', 'version.txt', "1.0\n", 'Only on the release branch');
        });
        // What makes the release branch one of the bases there are.
        $this->fork('other', 'origin/release');
        $this->fork('fix', 'origin/release', false);
        $commit = $this->commit('fix', 'fix.txt', "fixed\n", 'Fix');

        $this->pick('release', $commit);

        self::assertTrue($this->merged('fix'));
    }

    /** On a release branch as young as that, nothing says which of the two was meant. */
    public function testBetweenTwoBasesEquallyNearNothingIsMerged(): void
    {
        $this->fork('other', 'origin/release');
        $this->fork('fix', 'origin/release', false);
        $commit = $this->commit('fix', 'fix.txt', "fixed\n", 'Fix');

        $this->pick('main', $commit);

        self::assertFalse($this->merged('fix'));
    }

    /** The patch is kept, so nothing is lost -- but the backport is still to be taken. */
    public function testABackportTheTrunkAlreadyHasIsNotMergedYet(): void
    {
        $this->fork('fix', 'origin/release');
        $commit = $this->commit('fix', 'fix.txt', "fixed\n", 'Fix');

        $this->pick('main', $commit);

        self::assertFalse($this->merged('fix'));
        self::assertSame(0, $this->container->git()->orphanedBy('fix', 'fix'));
    }

    /** @param \Closure(string): string $amended what was merged, of what was written */
    #[DataProvider('otherVersions')]
    public function testAnotherVersionOfTheChangeIsNoCopy(string $content, \Closure $amended): void
    {
        $this->fork('fix', 'origin/release');
        $commit = $this->commit('fix', 'fix.txt', $content, "Fix\n\nChange-Id: I0123456789");

        $this->pick('release', $commit, $amended($content));

        self::assertFalse($this->merged('fix'));
        self::assertSame(1, $this->container->git()->orphanedBy('fix', 'fix'));
    }

    /** @return iterable<string, array{string, \Closure(string): string}> */
    public static function otherVersions(): iterable
    {
        yield 'other lines' => ["fixed\n", static fn (string $content): string => "fixed better\n"];
        yield 'another indentation' => ["if:\n  fixed\n", static fn (string $content): string => "if:\nfixed\n"];
        yield 'another binary' => ["\0\1\2", static fn (string $content): string => "\0\1\3"];
    }

    public function testABinaryFileIsComparedByWhatIsInIt(): void
    {
        $this->fork('fix', 'origin/release');
        $commit = $this->commit('fix', 'fix.bin', "\0\1\2", 'Fix');

        $this->pick('release', $commit);

        self::assertTrue($this->merged('fix'));
    }

    public function testOneCommitLeftOverKeepsTheBranch(): void
    {
        $this->fork('fix', 'origin/release');
        $commit = $this->commit('fix', 'fix.txt', "fixed\n", 'Fix');
        $this->commit('fix', 'more.txt', "more\n", 'More');

        $this->pick('release', $commit);

        self::assertFalse($this->merged('fix'));
        self::assertSame(1, $this->container->git()->orphanedBy('fix', 'fix'));
    }

    /** There is no patch to compare, so it cannot be shown to be anywhere else. */
    public function testAnEmptyCommitIsNeverACopy(): void
    {
        $this->fork('fix', 'origin/release');
        $this->git('.worktrees/fix', 'commit', '--quiet', '--allow-empty', '-m', 'Nothing');
        $this->git('', 'fetch', '--quiet');

        self::assertFalse($this->merged('fix'));
        self::assertSame(1, $this->container->git()->orphanedBy('fix', 'fix'));
    }

    public function testWorkThatCameInThroughAMergeIsMerged(): void
    {
        $this->fork('fix', 'origin/release');
        $this->commit('fix', 'fix.txt', "fixed\n", 'Fix');
        $this->onRemote('release', function (): void {
            $this->git('taking', 'merge', '--quiet', '--no-ff', '-m', 'Merge', 'fix');
        });

        self::assertTrue($this->merged('fix'));
    }

    /** Following the branch it was cut from is not work that was taken in. */
    public function testAForkThatWasOnlyPulledIsNotMerged(): void
    {
        $this->fork('fix', 'origin/release');
        $this->onRemote('release', function (): void {
            $this->commit('taking', 'next.txt', "next\n", 'Next');
        });
        $this->git('.worktrees/fix', 'merge', '--quiet', '--ff-only', 'origin/release');
        $this->onRemote('release', function (): void {
            $this->commit('taking', 'after.txt', "after\n", 'After');
        });

        self::assertFalse($this->merged('fix'));
    }

    public function testAForkNobodyHasCommittedToIsNotMerged(): void
    {
        $this->fork('seed', 'origin/release');
        $commit = $this->commit('seed', 'fix.txt', "fixed\n", 'Fix');
        $this->fork('fix', $commit);

        $this->pick('release', $commit);

        self::assertTrue($this->merged('seed'));
        self::assertFalse($this->merged('fix'));
    }

    /** A young one is all cherry-picks, so by its patches it would be on the trunk. */
    public function testAReleaseBranchIsNeverMergedIntoTheTrunk(): void
    {
        $commit = $this->commit('', 'trunk.txt', "new\n", 'On the trunk');
        $this->git('', 'push', '--quiet', 'origin', 'main');
        $this->pick('release', $commit);
        $this->fork('release', 'origin/release', false);

        self::assertFalse($this->merged('release'));
    }

    /** The branch that goes with the worktree is not where its work is kept. */
    public function testARemovalTakesABranchWhoseWorkIsKeptAndLeavesOneWhoseIsNot(): void
    {
        foreach (['taken', 'open'] as $name) {
            $this->fork($name, 'origin/release');
        }
        $commit = $this->commit('taken', 'taken.txt', "taken\n", 'Taken');
        $this->commit('open', 'open.txt', "open\n", 'Open');
        $this->pick('release', $commit);

        foreach (['taken', 'open'] as $name) {
            $this->container->manager()->remove($name, new StepReporter(static function (): void {}));
        }

        self::assertFalse($this->container->git()->hasRef('refs/heads/taken'));
        self::assertTrue($this->container->git()->hasRef('refs/heads/open'));
    }

    public function testADetachedCheckoutWhoseWorkIsKeptHoldsNothingOfItsOwn(): void
    {
        $this->fork('fix', 'origin/release');
        $this->git('.worktrees/fix', 'checkout', '--quiet', '--detach');
        $commit = $this->commit('fix', 'fix.txt', "fixed\n", 'Fix');
        self::assertSame(1, $this->container->git()->orphanedBy('fix', null));

        $this->pick('release', $commit);

        self::assertSame(0, $this->container->git()->orphanedBy('fix', null));
    }

    /** Written down for the next look, which is free as long as no branch moves. */
    public function testWhatWasComparedIsComparedAgainOnlyOnceABranchMoved(): void
    {
        $this->fork('fix', 'origin/release');
        $commit = $this->commit('fix', 'fix.txt', "fixed\n", 'Fix');
        self::assertFalse($this->merged('fix'));
        $file = $this->container->project()->stateDirectory() . '/cache/arrived.json';
        $written = (string) file_get_contents($file);
        // Told apart from an answer git gave.
        file_put_contents($file, str_replace('"arrived":[]', '"arrived":["fix"]', $written));
        self::assertTrue($this->merged('fix'), 'it was compared again though nothing moved');

        $this->commit('fix', 'more.txt', "more\n", 'More');
        self::assertFalse($this->merged('fix'), 'a commit was made, and the old answer stood');

        $this->pick('release', $commit);
        self::assertFalse($this->merged('fix'));
        $this->git('.worktrees/fix', 'reset', '--quiet', '--hard', $commit);
        self::assertTrue($this->merged('fix'));
    }

    /** As the list and the page about one worktree say it, which is the same. */
    private function merged(string $name): bool
    {
        $this->container->gitFacts()->invalidate();
        $listed = array_column($this->container->worktrees()->all(), null, 'name')[$name]->merged;
        self::assertSame($listed, $this->container->worktrees()->get($name)?->merged);

        return $listed;
    }

    private function fork(string $name, string $base, bool $recorded = true): void
    {
        $this->git('', 'worktree', 'add', '--quiet', '--no-track', '-b', $name, '.worktrees/' . $name, $base);
        $this->container->worktrees()->store($name, [
            'branch' => $name,
            'ownsBranch' => true,
            ...($recorded ? ['forkedFrom' => $base, 'forkedAt' => $this->git('.worktrees/' . $name, 'rev-parse', 'HEAD')] : []),
        ]);
    }

    private function commit(string $in, string $file, string $content, string $message): string
    {
        $in = $in === '' || $in === 'taking' ? $in : '.worktrees/' . $in;
        file_put_contents($this->root . '/' . $in . '/' . $file, $content);
        $this->git($in, 'add', $file);
        $this->git($in, 'commit', '--quiet', '-m', $message);

        return $this->git($in, 'rev-parse', 'HEAD');
    }

    /** As a review server merges: the same author and time, and a commit of its own. */
    private function pick(string $branch, string $commit, ?string $amended = null): void
    {
        $this->onRemote($branch, function () use ($commit, $amended): void {
            // Something in between, or the copy could come out as the same commit.
            $this->commit('taking', 'between.txt', "between\n", 'Between');
            $this->git('taking', 'cherry-pick', $commit);
            if ($amended !== null) {
                file_put_contents($this->root . '/taking/fix.txt', $amended);
                $this->git('taking', 'commit', '--quiet', '--all', '--amend', '--no-edit');
            }
        });
    }

    /** @param \Closure(): void $work */
    private function onRemote(string $branch, \Closure $work): void
    {
        $this->git('', 'worktree', 'add', '--quiet', '--detach', 'taking', 'origin/' . $branch);
        $work();
        $this->git('taking', 'push', '--quiet', 'origin', 'HEAD:' . $branch);
        $this->git('', 'worktree', 'remove', '--force', 'taking');
        $this->git('', 'fetch', '--quiet');
    }

    private function git(string $in, string ...$arguments): string
    {
        // A minute on with every call: commits made in one second share a date.
        $when = ($this->clock += 60) . ' +0000';
        $process = new Process(['git', ...array_values($arguments)], $this->root . '/' . $in, [
            'GIT_AUTHOR_NAME' => 'A Developer',
            'GIT_AUTHOR_EMAIL' => 'developer@example.com',
            'GIT_COMMITTER_NAME' => 'A Server',
            'GIT_COMMITTER_EMAIL' => 'server@example.com',
            'GIT_AUTHOR_DATE' => $when,
            'GIT_COMMITTER_DATE' => $when,
        ]);

        return trim($process->mustRun()->getOutput());
    }
}
