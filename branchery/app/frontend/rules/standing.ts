/**
 * Where a worktree stands, as the reader asks after it: what is broken, what is
 * nowhere but here, and what could go. Pure, like the filter beside it.
 */

import type { Worktree } from '../types.js';
import { finished } from './finished.js';

export const STANDINGS = ['all', 'broken', 'open', 'finished'] as const;

export type Standing = (typeof STANDINGS)[number];

/** A worktree can stand in more than one: a build that stopped may hold work as well. */
export function standing(worktrees: Worktree[], asked: Standing): Worktree[] {
    switch (asked) {
        case 'all':
            return worktrees;
        case 'broken':
            return worktrees.filter((worktree) => !worktree.ready || worktree.incomplete || worktree.stale);
        case 'open':
            return worktrees.filter((worktree) => worktree.changes > 0 || (worktree.ahead ?? 0) > 0);
        case 'finished':
            return finished(worktrees);
    }
}
