<?php

declare(strict_types=1);

namespace App\Git;

use App\Project;

/**
 * The same change under another hash -- what a rebase, a cherry-pick or a
 * review server that writes its own commits leaves behind.
 *
 * What counts is the patch itself. A Change-Id, or an author and the moment they
 * wrote it, only says where to look: a backport shares both with its original.
 * Whatever cannot be compared is no copy, so doubt keeps a branch.
 */
final readonly class Copies
{
    /** Beyond this a branch is a line of development, and comparing it is slow. */
    private const int LIMIT = 200;

    public function __construct(
        private Project $project,
        private Runner $runner,
    ) {
    }

    /**
     * Which of a worktree's commits stand on another branch or remote as well,
     * $except being the branch about to be deleted.
     *
     * @param list<string> $commits
     *
     * @return list<string>
     */
    public function elsewhere(string $name, array $commits, ?string $except): array
    {
        if ($commits === [] || \count($commits) > self::LIMIT) {
            return [];
        }
        $said = $this->runner->shell(self::COPIES . "\ncopies \"\$@\"", [
            $this->project->hostWorktreeDirectory($name),
            implode(' ', $commits),
            ...($except === null ? [] : ['--exclude=' . $except]),
            '--branches',
            '--remotes',
        ]);

        return $said->isSuccessful() ? array_values(array_intersect($commits, $said->lines())) : [];
    }

    /**
     * Which branches have arrived on the one they were cut from, as a merge or as
     * copies. Where no base was written down, or it names no branch, the nearest
     * of $bases is it -- and only that one: a backport still open on its release
     * branch has its patch on the trunk already.
     *
     * A branch a remote has under the same name is passed over. That is what a
     * release branch looks like, and one that is all cherry-picks has every one of
     * its commits on the trunk.
     *
     * @param array<string, ?string> $branches each with the base written down for it
     * @param list<string>           $bases
     *
     * @return ?list<string> null where git did not get to the end of it
     */
    public function arrived(array $branches, array $bases, ?string $remote): ?array
    {
        if ($branches === []) {
            return [];
        }
        $asked = [];
        foreach ($branches as $branch => $base) {
            $asked[] = $branch . "\t" . ($base ?? '');
        }

        $said = $this->runner->shell(self::COPIES . Facts::SPREAD . self::ARRIVED, [
            $this->project->hostRoot(),
            implode("\n", $asked),
            implode("\n", $bases),
            $remote ?? '',
            (string) self::LIMIT,
        ]);

        return $said->isSuccessful() ? GitOutput::arrivedOf($said->output) : null;
    }

    /**
     * Repository, commits, and then where to look as "git log" reads it; answers
     * with the commits that have a copy there.
     *
     * "--verbatim", because the other kinds of patch id leave whitespace out; the
     * full index, because a binary file is otherwise only said to differ.
     */
    private const string COPIES = <<<'SH'

        copies() {
            local repository="$1" commits="$2" own oldest alike
            local form='%H%x1f%at %ae%x1f%(trailers:key=Change-Id,valueonly,separator=%x20)'
            shift 2
            own="$(printf '%s\n' $commits |
                git -C "$repository" log --stdin --no-walk=unsorted --no-merges --no-show-signature --format="$form")" || return 1
            [ -n "$own" ] || return 0
            # A copy is never older than the work it was made from, but for a clock.
            oldest="$(printf '%s\n' "$own" | awk -F'\037' '
                { when = $2 + 0; if (NR == 1 || when < first) first = when }
                END { printf "%d", first - 86400 }')"
            # Both sides of every likeness: a patch is worth making for no other commit.
            alike="$(git -C "$repository" log --no-merges --no-show-signature --since="$oldest" --format="$form" "$@" |
                awk -F'\037' '
                    NR == FNR { mine[$1] = $2 FS $3; written[$2]; if ($3 != "") change[$3]; next }
                    !($1 in mine) && ($2 in written || $3 in change) { print "there", $1; met[$2]; if ($3 != "") met[$3] }
                    END { for (commit in mine) { split(mine[commit], key, FS); if (key[1] in met || key[2] in met) print "mine", commit } }
                ' <(printf '%s\n' "$own") -)"
            [ -n "$alike" ] || return 0
            printf '%s\n' "$alike" | cut -d' ' -f2 |
                git -C "$repository" diff-tree --stdin --root -r -p --binary --full-index --no-renames --no-ext-diff --no-textconv |
                git -C "$repository" patch-id --verbatim |
                awk '
                    NR == FNR { side[$2] = $1; next }
                    side[$2] == "there" { there[$1]; next }
                    { patch[$2] = $1 }
                    END { for (commit in patch) if (patch[commit] in there) print commit }
                ' <(printf '%s\n' "$alike") -
        }
        SH;

    private const string ARRIVED = <<<'SH'

        # What the remote has wins: a local copy of a release branch lags behind it.
        resolve() {
            for ref in "refs/remotes/$1" ${remote:+"refs/remotes/$remote/$1"} "refs/heads/$1"; do
                if [ -n "${here[$ref]:-}" ]; then
                    printf '%s\n' "$ref"
                    return 0
                fi
            done
        }

        # Two equally near leave it open which one the branch is meant for.
        nearest() {
            fewest=''
            near=''
            for candidate in $bases; do
                count="$(git -C "$repository" rev-list --count "$candidate..$1" 2>/dev/null)" || continue
                if [ -z "$fewest" ] || [ "$count" -lt "$fewest" ]; then
                    fewest="$count"
                    near="$candidate"
                elif [ "$count" -eq "$fewest" ]; then
                    near=''
                fi
            done
            printf '%s\n' "$near"
        }

        # A base that was only pulled holds the branch as well, on its own first
        # parents. Only work that came in through a merge stands beside them.
        through_a_merge() {
            after="$(git -C "$repository" rev-list --first-parent "$1..$2" 2>/dev/null | tail -1)"
            [ -n "$after" ] || return 1
            before="$(git -C "$repository" rev-parse --verify --quiet "$after^1")" || return 1
            [ "$before" != "$(git -C "$repository" rev-parse "$1")" ]
        }

        stand() {
            [ -z "${held[$1]:-}" ] || return 0
            base=''
            [ -z "$2" ] || base="$(resolve "$2")"
            [ -n "$base" ] || base="$(nearest "refs/heads/$1")"
            [ -n "$base" ] || return 0
            own="$(git -C "$repository" rev-list --max-count="$((limit + 1))" "$base..refs/heads/$1" 2>/dev/null)" || return 0
            if [ -z "$own" ]; then
                if through_a_merge "refs/heads/$1" "$base"; then printf 'merged\t%s\n' "$1"; fi
            elif [ "$(printf '%s\n' "$own" | wc -l)" -le "$limit" ]; then
                printf 'own\t%s\t%s\t%s\n' "$1" "$base" "$(printf '%s' "$own" | tr '\n' ' ')"
            fi
        }

        copied() {
            # Nothing on the base is a copy from before the first of them was cut.
            parting="$(git -C "$repository" merge-base --octopus "$1" $3 2>/dev/null)"
            copies "$repository" "$2" "$1" ${parting:+"^$parting"} 2>/dev/null | while IFS= read -r commit; do
                printf 'copied\t%s\t%s\n' "$1" "$commit"
            done
        }

        repository="$1"
        remote="$4"
        limit="$5"
        # Every name is looked up, so they are read once and not asked for one by one.
        declare -A here held
        while IFS= read -r ref; do
            here["$ref"]=1
            case "$ref" in refs/remotes/*/*) held["${ref#refs/remotes/*/}"]=1 ;; esac
        done < <(git -C "$repository" for-each-ref --format='%(refname)' refs/heads refs/remotes 2>/dev/null)
        [ "${#here[@]}" -gt 0 ] || exit 1
        bases="$(printf '%s\n' "$3" | while IFS= read -r name; do
            [ -z "$name" ] || resolve "$name"
        done | grep '^refs/remotes/' | awk '!seen[$0]++')"
        standing="$(printf '%s\n' "$2" | spread stand)"
        printf '%s\n' "$standing"
        printf '%s\n' "$standing" |
            awk -F'\t' '
                $1 == "own" { of[$3] = of[$3] $4 " "; tips[$3] = tips[$3] "refs/heads/" $2 " " }
                END { for (base in of) printf "%s\t%s\t%s\n", base, of[base], tips[base] }' |
            spread copied
        SH;
}
