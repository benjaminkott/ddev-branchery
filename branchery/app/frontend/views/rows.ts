/**
 * A worktree as a row of the list, and the one checkout that stands over it --
 * which is of another kind, the worktrees being cut from it.
 */

import { html, nothing, type TemplateResult } from 'lit';
import { host, slug } from '../dom.js';
import { busyWith, doingWord, state, t } from '../state.js';
import type { Branch, ForeignWorktree, JobHandlers, RunningJob, Worktree } from '../types.js';
import { ago, chip, handOver } from './controls.js';
import { remove } from './operations.js';
import { askRebuild } from './rebuild.js';
import { bar } from './waiting.js';

/** Not a link: the page about it would only say it does not exist. */
export function making(job: RunningJob): TemplateResult {
    return html`<tr>
        <td>
            <bk-lines>
                <bk-text strong mono>${job.subject}</bk-text>
                ${doing(`${t('table.making')} · ${job.step?.label ?? doingWord(job.command)}`)}
            </bk-lines>
        </td>
        <td></td>
        <td></td>
        <td></td>
    </tr>`;
}

function doing(what: string): TemplateResult {
    return html`<bk-text variant="small" muted overflow="ellipsis"><bk-spinner slot="start"></bk-spinner>${what}</bk-text>`;
}

export function row(worktree: Worktree, handlers: JobHandlers): TemplateResult {
    const busy = busyWith(worktree.name);

    return html`<tr>
        <td>
            <bk-lines>
                <bk-cluster>
                    <a data-row-link href="#/w/${encodeURIComponent(worktree.name)}"
                        ><bk-text variant="inherit" strong mono>${worktree.name}</bk-text></a
                    >
                    ${busy === undefined ? marks(worktree) : nothing}
                </bk-cluster>
                ${busy === undefined ? described(worktree) : doing(busy)}
            </bk-lines>
        </td>
        <td>${outstanding(worktree)}</td>
        <td><bk-text variant="small" tabular muted>${worktree.php}</bk-text></td>
        <td>${ways(worktree, busy !== undefined, handlers)}</td>
    </tr>`;
}

/** The site is one press from the list, being what most visits come for; the rest is in the menu. */
function ways(worktree: Worktree, busy: boolean, handlers: JobHandlers): TemplateResult {
    return html`<bk-cluster nowrap>
        <bk-button
            variant="ghost"
            size="sm"
            icon="external"
            href=${worktree.url}
            target="_blank"
            label=${t('table.openSiteAt', { host: host(worktree.url) })}
        ></bk-button>
        <bk-menu placement="bottom-end" @select=${(event: Event) => chosen(event, worktree, handlers)}>
            <bk-button
                slot="trigger"
                variant="ghost"
                size="sm"
                icon="more-horiz"
                label=${t('table.actionsOf', { name: worktree.name })}
            ></bk-button>
            ${worktree.entrypoints.map(
                (entry) =>
                    html`<bk-menu-item icon="language" href=${entry.url} target="_blank"
                        >${t('detail.openAt', { name: entry.name })}</bk-menu-item
                    >`,
            )}
            ${worktree.editors.map(
                (editor) =>
                    html`<bk-menu-item icon="code" value=${`open:${editor.url}`}
                        >${t('detail.editor', { name: editor.name })}</bk-menu-item
                    >`,
            )}
            ${
                worktree.entrypoints.length + worktree.editors.length === 0
                    ? nothing
                    : html`<bk-menu-divider></bk-menu-divider>`
            }
            <bk-menu-item icon="restart-alt" value="rebuild" ?disabled=${busy}>${t('table.rebuild')}</bk-menu-item>
            <bk-menu-item icon="delete" tone="danger" value="remove" ?disabled=${busy}
                >${t('table.remove')}</bk-menu-item
            >
        </bk-menu>
    </bk-cluster>`;
}

function chosen(event: Event, worktree: Worktree, handlers: JobHandlers): void {
    const { value } = (event as CustomEvent<{ value: string }>).detail;
    if (value.startsWith('open:')) {
        handOver(value.slice('open:'.length));
    } else if (value === 'rebuild') {
        askRebuild(worktree, handlers);
    } else if (value === 'remove') {
        void remove(worktree, handlers);
    }
}

/**
 * A state and never a count, the numbers having a column of their own: how the
 * build went, where the branch got to (merged over gone, being the more
 * useful), and whether what is installed still matches what is checked out.
 */
export function marks(worktree: Worktree): TemplateResult {
    return html`${built(worktree)}${became(worktree)}${
        worktree.stale ? chip(t('table.staleMark'), 'warning') : nothing
    }`;
}

function built(worktree: Worktree): TemplateResult | typeof nothing {
    if (!worktree.ready) {
        return chip(t('table.unbuilt'), 'warning');
    }

    return worktree.incomplete ? chip(t('table.unfinished'), 'danger') : nothing;
}

function became(worktree: Worktree): TemplateResult | typeof nothing {
    if (worktree.merged) {
        // Work that arrived where it was going is the good end of a worktree.
        return chip(t('table.mergedMark'), 'success');
    }

    return worktree.gone ? chip(t('table.goneMark'), 'neutral') : nothing;
}

/**
 * Over the worktrees rather than among them: they are cut from it, and it is
 * the one checkout Branchery neither made nor can remove.
 */
export function checkout(): TemplateResult | typeof nothing {
    const project = state.project;
    if (project === null) {
        return state.loading ? waitingCheckout() : nothing;
    }
    const busy = busyWith(project.name);

    return html`<bk-card>
        <bk-text slot="eyebrow" variant="small" muted>${t('overview.checkout')}</bk-text>
        <bk-lines slot="header">
            <bk-cluster>
                <bk-link variant="title" href="#/w/${encodeURIComponent(project.name)}"
                    ><bk-text variant="inherit" strong mono>${project.name}</bk-text></bk-link
                >
                ${busy === undefined ? html`${marks(project)}${counts(project)}` : nothing}
            </bk-cluster>
            ${busy === undefined ? described(project, true) : doing(busy)}
        </bk-lines>
        <bk-button slot="actions" href=${project.url} target="_blank" icon-end="external"
            >${t('table.openSite')}</bk-button
        >
        <bk-facts>
            <bk-facts-item label=${t('table.address')}
                ><bk-text mono variant="small">${host(project.url)}</bk-text></bk-facts-item
            >
            <bk-facts-item label=${t('table.database')}
                ><bk-text mono variant="small">${project.database}</bk-text></bk-facts-item
            >
            <bk-facts-item label=${t('table.php')}
                ><bk-text mono variant="small">${project.php}</bk-text></bk-facts-item
            >
        </bk-facts>
    </bk-card>`;
}

/** Its arrival would push the list down under a reader already looking at it. */
function waitingCheckout(): TemplateResult {
    return html`<bk-card>
        <bk-text slot="eyebrow" variant="small" muted>${t('overview.checkout')}</bk-text>
        <bk-lines slot="header">${bar()}${bar()}</bk-lines>
        <bk-facts>
            <bk-facts-item label=${t('table.address')}>${bar()}</bk-facts-item>
            <bk-facts-item label=${t('table.database')}>${bar()}</bk-facts-item>
            <bk-facts-item label=${t('table.php')}>${bar()}</bk-facts-item>
        </bk-facts>
    </bk-card>`;
}

export function branchRow(branch: Branch, create: (name: string) => void): TemplateResult {
    // Said only where there is a remote to be missing from.
    const nowhere = !branch.onRemote && state.remotes.length > 0;

    return html`<tr>
        <td>
            <bk-lines>
                <bk-cluster>
                    <a data-row-link href="#/b/${encodeURIComponent(branch.name)}"
                        ><bk-text variant="inherit" strong mono>${branch.name}</bk-text></a
                    >
                    ${nowhere ? chip(t('table.nowhere'), 'warning') : nothing}
                </bk-cluster>
                ${
                    branch.tip === null
                        ? nothing
                        : html`<bk-text variant="small" muted overflow="ellipsis">${branch.tip.subject}</bk-text>`
                }
            </bk-lines>
        </td>
        <td><bk-text variant="small" muted overflow="nowrap">${ago(branch.when)}</bk-text></td>
        <td>
            <bk-button
                variant="ghost"
                size="sm"
                icon="add"
                label=${t('table.worktreeOf', { branch: branch.name })}
                @click=${() => create(branch.name)}
            ></bk-button>
        </td>
    </tr>`;
}

/** No press and no menu: what there is to read is the branch, and only where there is one. */
export function foreignRow(worktree: ForeignWorktree): TemplateResult {
    const path = html`<bk-text variant="inherit" strong mono>${worktree.path}</bk-text>`;

    return html`<tr>
        <td>
            <bk-lines>
                ${
                    worktree.branch === null
                        ? path
                        : html`<a data-row-link href="#/b/${encodeURIComponent(worktree.branch)}">${path}</a>`
                }
                <bk-text variant="small" muted overflow="ellipsis"
                    >${[worktree.branch ?? t('table.detached'), worktree.tip?.subject ?? ''].filter((part) => part !== '').join(' · ')}</bk-text
                >
            </bk-lines>
        </td>
    </tr>`;
}

/**
 * The subject names a piece of work faster than its branch does, and the branch
 * is said only where the name of the worktree does not say it already.
 */
function described(worktree: Worktree, always = false): TemplateResult {
    const branch = always || slug(worktree.branch) !== worktree.name ? worktree.branch : '';

    return html`<bk-text variant="small" muted overflow="ellipsis"
        >${[branch, worktree.tip?.subject ?? ''].filter((part) => part !== '').join(' · ')}</bk-text
    >`;
}

/** Counts of work that is somewhere it will not stay. A quiet row says nothing. */
function outstanding(worktree: Worktree): TemplateResult | typeof nothing {
    const said = unsettled(worktree);

    return said.length === 0
        ? nothing
        : html`<bk-lines
              >${said.map((line) => html`<bk-text variant="small" tabular muted overflow="nowrap">${line}</bk-text>`)}</bk-lines
          >`;
}

/** The same counts where there is no column to hold them. */
function counts(worktree: Worktree): TemplateResult[] {
    return unsettled(worktree).map((line) => chip(line));
}

function unsettled(worktree: Worktree): string[] {
    return [
        ...(worktree.changes > 0 ? [t('table.changes', { count: worktree.changes })] : []),
        ...((worktree.ahead ?? 0) > 0 ? [t('table.unpushed', { count: worktree.ahead ?? 0 })] : []),
        ...((worktree.behind ?? 0) > 0 ? [t('table.behind', { count: worktree.behind ?? 0 })] : []),
    ];
}
