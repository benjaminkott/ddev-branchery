/** Every place and the few presses that need no page, found by typing. */

import type { BkCommandPalette, CommandItem } from '@bk2k/ui/bk-command-palette.js';
import { query } from '../dom.js';
import { state, t } from '../state.js';
import type { JobHandlers } from '../types.js';
import { openCreate } from './create.js';

const palette = query<BkCommandPalette>('#palette');

/** Filled again on every draw, so what it offers is what there is. */
export function paintPalette(handlers: JobHandlers): void {
    palette.label = t('palette.label');
    palette.placeholder = t('palette.placeholder');
    palette.items = [...presses(), ...places()];
    palette.onselect = (event: Event) => {
        if ((event as CustomEvent<{ item: CommandItem }>).detail.item.id === 'create') {
            openCreate(handlers);
        }
    };
}

export function openPalette(): void {
    palette.show();
}

function presses(): CommandItem[] {
    return [{ id: 'create', label: t('nav.newWorktree'), icon: 'add', group: t('detail.actions'), shortcut: 'N' }];
}

function places(): CommandItem[] {
    return [
        ...[state.project, ...state.worktrees]
            .filter((worktree) => worktree !== null)
            .map((worktree) => ({
                id: `w:${worktree.name}`,
                label: worktree.name,
                description: worktree.tip?.subject ?? worktree.branch,
                keywords: [worktree.branch, worktree.database],
                icon: 'account-tree',
                group: t('nav.worktrees'),
                href: `#/w/${encodeURIComponent(worktree.name)}`,
            })),
        // One on no branch has no page to lead to.
        ...state.foreignWorktrees.flatMap(({ path, branch, tip }) =>
            branch === null
                ? []
                : [
                      {
                          id: `f:${path}`,
                          label: path,
                          description: branch,
                          keywords: [branch, tip?.subject ?? ''],
                          icon: 'account-tree',
                          group: t('nav.worktrees'),
                          href: `#/b/${encodeURIComponent(branch)}`,
                      },
                  ],
        ),
        ...state.branches.map((branch) => ({
            id: `b:${branch.name}`,
            label: branch.name,
            description: branch.tip?.subject ?? '',
            icon: 'call-split',
            group: t('palette.branches'),
            href: `#/b/${encodeURIComponent(branch.name)}`,
        })),
    ];
}
