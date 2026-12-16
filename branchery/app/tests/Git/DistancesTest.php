<?php

declare(strict_types=1);

namespace App\Tests\Git;

use App\Git\Facts;
use App\Kept;
use App\Tests\Fake\Wiring;
use PHPUnit\Framework\Attributes\CoversClass;
use PHPUnit\Framework\TestCase;

/**
 * How far branches stand apart is counted between commits, so it is counted once
 * -- and a count handed out for a branch that has moved would say where it was.
 */
#[CoversClass(Facts::class)]
#[CoversClass(Kept::class)]
final class DistancesTest extends TestCase
{
    private string $root;

    protected function setUp(): void
    {
        $this->root = sys_get_temp_dir() . '/branchery-distances-' . bin2hex(random_bytes(4));
    }

    protected function tearDown(): void
    {
        (new Wiring($this->root))->remove();
    }

    public function testOnlyThePairsOfABranchThatMovedAreCountedAgain(): void
    {
        $first = $this->look(['main' => 'aaa', 'fix' => 'bbb', '13' => 'ccc'], ["fix\tmain\t4\t1", "13\tfix\t2\t3", "13\tmain\t5\t6"]);
        self::assertSame([4, 1], $first[0]['fix']['main']);
        self::assertSame([1, 4], $first[0]['main']['fix']);
        self::assertNotNull($first[1]);

        $second = $this->look(['main' => 'aaa', 'fix' => 'bbb', '13' => 'ccc'], []);
        self::assertSame($first[0], $second[0]);
        self::assertNull($second[1], 'nothing moved, and it was counted again');

        $third = $this->look(['main' => 'aaa', 'fix' => 'ddd', '13' => 'ccc'], ["fix\tmain\t4\t2", "13\tfix\t2\t4"]);
        self::assertSame([4, 2], $third[0]['fix']['main']);
        self::assertSame([5, 6], $third[0]['13']['main']);
        self::assertNotNull($third[1]);
        self::assertStringNotContainsString("13\tmain", $third[1]);
        self::assertStringNotContainsString('bbb', (string) file_get_contents($this->root . '/.ddev/branchery/var/cache/distances.json'));
    }

    /**
     * One request, as a process of its own would make it.
     *
     * @param array<int|string, string> $tips
     * @param list<string>              $counted
     *
     * @return array{array<int|string, array<int|string, array{int, int}>>, ?string} the distances, and the pairs git was asked for
     */
    private function look(array $tips, array $counted): array
    {
        $wiring = new Wiring($this->root);
        $refs = array_map(static fn (int|string $name, string $tip): string => $tip . ' refs/heads/' . $name, array_keys($tips), $tips);
        $wiring->web->answer('spread apart', implode("\n", $counted));
        $wiring->web->answer('\\036tips', implode("\n", ["\x1etips", ...$refs]));
        $names = array_map(strval(...), array_keys($tips));
        $distances = $wiring->git->distances($names, $names);
        foreach ($wiring->web->commands() as $command) {
            if (str_contains($command[2] ?? '', 'spread apart')) {
                return [$distances, $command[5]];
            }
        }

        return [$distances, null];
    }
}
