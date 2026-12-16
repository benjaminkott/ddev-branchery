import assert from 'node:assert/strict';
import { test } from 'node:test';
import type { Worktree } from '../types.js';
import { standing } from '../rules/standing.js';

function worktree(name: string, said: Partial<Worktree> = {}): Worktree {
    return {
        name,
        ready: true,
        incomplete: false,
        stale: false,
        changes: 0,
        ahead: 0,
        merged: false,
        gone: false,
        isProject: false,
        ...said,
    } as Worktree;
}

const all = [
    worktree('quiet'),
    worktree('unbuilt', { ready: false }),
    worktree('stopped', { incomplete: true, changes: 2 }),
    worktree('behind-its-build', { stale: true }),
    worktree('unpushed', { ahead: 1 }),
    worktree('nowhere', { ahead: null }),
    worktree('merged', { merged: true }),
];

const names = (worktrees: Worktree[]): string[] => worktrees.map((entry) => entry.name);

void test('a build that is missing, stopped or out of date is broken', () => {
    assert.deepEqual(names(standing(all, 'broken')), ['unbuilt', 'stopped', 'behind-its-build']);
});

void test('work that is only here is open, and one worktree can be both', () => {
    assert.deepEqual(names(standing(all, 'open')), ['stopped', 'unpushed']);
});

void test('finished is what tidying up offers', () => {
    assert.deepEqual(names(standing(all, 'finished')), ['merged']);
});

void test('all of them is the list as it was', () => {
    assert.equal(standing(all, 'all'), all);
});
