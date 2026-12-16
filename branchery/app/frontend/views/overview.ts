/** Overview of all worktrees of the project. */

import { isModalOpen } from '@bk2k/ui/modal.js';
import { html, nothing, type TemplateResult } from 'lit';
import { api } from '../api.js';
import { repositoryName } from '../dom.js';
import { keep, recall } from '../kept.js';
import { go } from '../router.js';
import { found, matching, matchingBranches, matchingForeign } from '../rules/filter.js';
import { finished } from '../rules/finished.js';
import { byBase } from '../rules/lineage.js';
import { heading, listing, type ListState } from '../rules/listing.js';
import { pendingCreations } from '../rules/pending.js';
import { type Standing, standing, STANDINGS } from '../rules/standing.js';
import { reportError, setError, state, t } from '../state.js';
import type { JobHandlers, Worktree } from '../types.js';
import { lastError, section, valueOf, wayOut } from './controls.js';
import { openCreate } from './create.js';
import { branchRow, checkout, foreignRow, making, row } from './rows.js';
import { openTidy } from './tidy.js';
import { View } from './view.js';
import { bar } from './waiting.js';

export type OverviewHandlers = JobHandlers;

/** From how many rows the page is filtered rather than read. Branches count towards it. */
const FILTER_FROM = 6;

/**
 * How many branches without a worktree are shown before the rest are one press
 * away. A repository has hundreds, and the freshest are the ones somebody is
 * about to want; the field searches all of them either way.
 */
const BRANCHES_SHOWN = 10;

/**
 * The worktrees of the project, and the branches none has been made of yet.
 *
 * What it keeps is what a reader is in the middle of -- what they have typed
 * into the filter, whether they asked for every branch -- and it is kept on the
 * element rather than in the module because the list is drawn again whenever an
 * operation ends or a language changes. A filter that emptied itself then would
 * put the reader back in front of all forty rows.
 */
export class OverviewView extends View {
    /** Set by the shell, which is what a press here reaches an operation through. */
    handlers!: OverviewHandlers;

    private needle = '';

    /** Which of them, by where they stand -- beside what was typed, and both at once. */
    private asked: Standing = 'all';

    private allBranches = false;

    override willUpdate(): void {
        // Not while the answer is still on its way: a length read then is the
        // length of nothing, and the next cold page would expect one row.
        if (!state.loading) {
            rememberRows();
        }
    }

    protected override arrived(): void {
        window.addEventListener('keydown', this.reachedByKey);
        this.untilLeft(() => window.removeEventListener('keydown', this.reachedByKey));
    }

    /** What both questions about the list are answered out of -- see listing.ts. */
    private listState(all: Worktree[], shown: number, pending: number): ListState {
        return {
            unreachable: state.unreachable,
            loading: state.loading,
            entries: all.length,
            total: state.worktrees.length,
            shown,
            pending,
            filtered: this.needle.trim() !== '' || this.asked !== 'all',
        };
    }

    override render(): TemplateResult {
        const all = entries();
        // Under the branch they were cut from -- what a graph does with lanes, and
        // what a table can do with order.
        const shown = byBase(
            standing(matching(state.worktrees, this.needle), this.asked),
            state.project?.branch ?? state.branch,
        );

        return html`<bk-grid cols="1">
            ${lastError()}
            <bk-page-header>
                <span slot="heading">${nameless() ? bar() : whichProject()}</span>
                ${state.repository === null ? nothing : wayOut(state.repository, t('detail.repository'), 'actions')}
                ${this.fetching()}
                <bk-button
                    slot="actions"
                    id="create"
                    variant="solid"
                    tone="accent"
                    icon="add"
                    @click=${() => openCreate(this.handlers)}
                    >${t('nav.newWorktree')}</bk-button
                >
            </bk-page-header>
            ${checkout()} ${this.worktrees(all, shown)} ${this.foreign()} ${this.freeBranches()}
        </bk-grid>`;
    }

    private worktrees(all: Worktree[], shown: Worktree[]): TemplateResult | typeof nothing {
        const said = heading(this.listState(all, shown.length, 0));

        return said === null
            ? nothing
            : section(
                  t(said.key, said.params),
                  html`${all.length + state.branches.length >= FILTER_FROM ? this.narrowing() : nothing}
                  ${this.tidyNote(all)} ${this.list(all, shown)}`,
              );
    }

    /**
     * Over the list and not in it: a row suggesting its own removal is an offer
     * where the reader is scanning for something else.
     */
    private tidyNote(all: Worktree[]): TemplateResult | typeof nothing {
        const done = finished(all);
        if (done.length === 0 || state.loading || (this.asked !== 'all' && this.asked !== 'finished')) {
            return nothing;
        }

        return html`<bk-alert tone="info" variant="soft"
            >${t('tidy.note', { count: done.length, names: named(done) })}<bk-button
                slot="actions"
                size="sm"
                @click=${() => openTidy(all, this.handlers)}
                >${t('tidy.open')}</bk-button
            ></bk-alert
        >`;
    }

    /** What was typed and where they stand, which narrow the same list together. */
    private narrowing(): TemplateResult {
        return html`<bk-bar>
            <bk-input-text
                id="filter"
                type="search"
                icon="search"
                shortcut="/"
                clearable
                aria-label=${t('overview.filter')}
                placeholder=${t('overview.filterPlaceholder')}
                .value=${this.needle}
                @input=${(event: Event) => this.narrow(valueOf(event))}
                @change=${(event: Event) => this.narrow(valueOf(event))}
                @keydown=${(event: KeyboardEvent) => this.leaveOrOpen(event)}
            ></bk-input-text>
            <bk-segmented
                slot="end"
                wrap
                aria-label=${t('standing.label')}
                value=${this.asked}
                @change=${(event: Event) => {
                    this.asked = valueOf(event) as Standing;
                    this.requestUpdate();
                }}
                >${STANDINGS.map(
                    (asked) =>
                        html`<bk-segmented-item
                            value=${asked}
                            count=${standing(state.worktrees, asked).length}
                            >${t(`standing.${asked}`)}</bk-segmented-item
                        >`,
                )}</bk-segmented
            >
        </bk-bar>`;
    }

    private narrow(value: string): void {
        this.needle = value;
        this.requestUpdate();
    }

    private leaveOrOpen(event: KeyboardEvent): void {
        if (event.key === 'Escape') {
            (event.currentTarget as HTMLElement).blur();
            this.narrow('');

            return;
        }

        // Type a few letters, press return, be there.
        if (event.key === 'Enter') {
            // The project's own checkout only where the list has nothing: it stands
            // over the field rather than in what it narrows.
            const first =
                matching(state.worktrees, this.needle)[0] ??
                matching(state.project === null ? [] : [state.project], this.needle)[0];
            if (first !== undefined) {
                event.preventDefault();
                go(`/w/${first.name}`);
            }
        }
    }

    private list(all: Worktree[], shown: Worktree[]): TemplateResult | typeof nothing {
        // A worktree on its way has no directory and so no row; its operation
        // stands in for it, so the list never says "none" while one is being made.
        const pending = pendingCreations(
            state.runningJobs,
            all.map((worktree) => worktree.name),
        ).filter((job) => found(job.subject, this.needle));

        const said = listing(this.listState(all, shown.length, pending.length));
        if (said.shown === 'nothing') {
            return nothing;
        }
        const waiting = said.shown === 'waiting';
        const noMatch = said.shown === 'empty' && said.because === 'noMatch';

        // What is being made stands first: a row at the end of a long list is one
        // nobody sees arrive.
        return html`<bk-table
            surface
            hover-rows
            responsive="cards"
            class="branchery-worktrees"
            label=${t('nav.worktrees')}
            ?busy=${waiting}
            skeleton-rows=${rowsToExpect()}
        >
            <table>
                <thead>
                    <tr>
                        <th scope="col" data-card="title">${t('table.worktree')}</th>
                        <th scope="col">${t('table.outstanding')}</th>
                        <th scope="col" data-card="hidden">${t('table.php')}</th>
                        <th scope="col" data-card="meta"><bk-visually-hidden>${t('detail.actions')}</bk-visually-hidden></th>
                    </tr>
                </thead>
                <tbody>
                    ${
                        said.shown === 'rows'
                            ? html`${pending.map(making)}${shown.map((worktree) => row(worktree, this.handlers))}`
                            : nothing
                    }
                </tbody>
            </table>
            <bk-empty-state
                slot="empty"
                icon=${noMatch ? 'search-off' : 'account-tree'}
                heading=${t(noMatch ? 'overview.noMatch' : 'table.empty')}
                >${
                    noMatch
                        ? html`<bk-button slot="actions" @click=${() => this.showAll()}>${t('overview.showAll')}</bk-button>`
                        : html`<bk-button slot="actions" icon="add" @click=${() => openCreate(this.handlers)}
                          >${t('nav.newWorktree')}</bk-button
                      >`
                }</bk-empty-state
            >
        </bk-table>`;
    }

    private showAll(): void {
        this.asked = 'all';
        this.narrow('');
    }

    /** Worktrees that are not Branchery's, under its own and with nothing to press. */
    private foreign(): TemplateResult | typeof nothing {
        const matched = matchingForeign(state.foreignWorktrees, this.needle);
        // Where they stand is a question about the worktrees managed here alone.
        if (state.loading || matched.length === 0 || this.asked !== 'all') {
            return nothing;
        }

        return section(
            t('overview.foreign', { count: matched.length }),
            html`<bk-text muted>${t('overview.foreignNote')}</bk-text>
                <bk-table
                    surface
                    hover-rows
                    responsive="cards"
                    class="branchery-foreign"
                    label=${t('overview.foreign', { count: matched.length })}
                >
                    <table>
                        <thead>
                            <tr>
                                <th scope="col" data-card="title">${t('table.path')}</th>
                            </tr>
                        </thead>
                        <tbody>
                            ${matched.map(foreignRow)}
                        </tbody>
                    </table>
                </bk-table>`,
        );
    }

    /**
     * The freshest first, which is the order git was asked in. Nothing where the
     * filter leaves none: a section that stayed whole under a search would answer
     * a question nobody asked.
     */
    private freeBranches(): TemplateResult | typeof nothing {
        if (state.loading || state.branches.length === 0) {
            return nothing;
        }
        const matched = matchingBranches(state.branches, this.needle);
        if (matched.length === 0) {
            return nothing;
        }
        const rest = matched.length - BRANCHES_SHOWN;
        const shown = this.allBranches || rest <= 0 ? matched : matched.slice(0, BRANCHES_SHOWN);
        const create = (name: string): void => openCreate(this.handlers, name);

        return section(
            this.needle.trim() === ''
                ? t('overview.branches', { count: state.branches.length })
                : t('overview.branchesMatching', { shown: matched.length, total: state.branches.length }),
            html`<bk-table surface hover-rows responsive="cards" class="branchery-branches" label=${t('palette.branches')}>
                    <table>
                        <thead>
                            <tr>
                                <th scope="col" data-card="title">${t('table.branch')}</th>
                                <th scope="col">${t('table.when')}</th>
                                <th scope="col" data-card="meta"><bk-visually-hidden>${t('detail.actions')}</bk-visually-hidden></th>
                            </tr>
                        </thead>
                        <tbody>
                            ${shown.map((branch) => branchRow(branch, create))}
                        </tbody>
                    </table>
                </bk-table>
                ${
                    this.allBranches || rest <= 0
                        ? nothing
                        : html`<bk-cluster
                              ><bk-button
                                  variant="ghost"
                                  @click=${() => {
                                      this.allBranches = true;
                                      this.requestUpdate();
                                  }}
                                  >${t('overview.showAllBranches', { count: rest })}</bk-button
                              ></bk-cluster
                          >`
                }`,
        );
    }

    /**
     * Only where there is something to fetch from -- a button that can only fail
     * is worse than none. With one remote the button names it.
     */
    private fetching(): TemplateResult | typeof nothing {
        const remotes = state.remotes;
        const first = remotes[0];
        if (first === undefined) {
            return nothing;
        }
        if (remotes.length === 1) {
            return html`<bk-button slot="actions" icon="sync" @click=${() => void this.startFetch(first)}
                >${t('nav.fetch', { remote: first })}</bk-button
            >`;
        }

        return html`<bk-menu
            slot="actions"
            placement="bottom-end"
            @select=${(event: Event) => void this.startFetch((event as CustomEvent<{ value: string }>).detail.value)}
        >
            <bk-button slot="trigger" icon="sync" icon-end="chevron-down">${t('nav.fetchFrom')}</bk-button>
            ${remotes.map((remote) => html`<bk-menu-item value=${remote}>${remote}</bk-menu-item>`)}
        </bk-menu>`;
    }

    private async startFetch(remote: string): Promise<void> {
        try {
            const result = await api.fetch(remote);
            setError('');
            this.handlers.onJob(result.job, null, 'fetch');
        } catch (error) {
            reportError(error);
        }
    }

    /**
     * "n" to make one; the field carries its own "/". Ignored wherever a key
     * already means something else, which is asked of the innermost element: the
     * field of a control stands in its shadow root.
     */
    private readonly reachedByKey = (event: KeyboardEvent): void => {
        if (event.key !== 'n' || event.altKey || event.ctrlKey || event.metaKey || event.defaultPrevented) {
            return;
        }
        const target = event.composedPath()[0];
        if (
            isModalOpen() ||
            (target instanceof Element && target.closest('input, textarea, select, [contenteditable]') !== null)
        ) {
            return;
        }
        event.preventDefault();
        openCreate(this.handlers);
    };
}

customElements.define('branchery-overview', OverviewView);

/**
 * The repository names it where there is one -- "TYPO3GmbH/blog" -- and DDEV's
 * own name stands where a checkout was cloned from a directory.
 */
function whichProject(): string {
    if (state.repository !== null) {
        return repositoryName(state.repository);
    }

    return state.projectName === '' ? t('nav.worktrees') : state.projectName;
}

/**
 * Before the first answer the fallback above is true of every project, and a
 * title changing under the reader cannot be mistaken for the page settling.
 */
function nameless(): boolean {
    return state.loading && state.repository === null && state.projectName === '';
}

function named(worktrees: Worktree[]): string {
    return worktrees.map((worktree) => worktree.name).join(', ');
}

/**
 * What the page counts, warns about and refuses a name to -- not the list,
 * which is the worktrees alone.
 */
function entries(): Worktree[] {
    return state.project ? [state.project, ...state.worktrees] : state.worktrees;
}

/**
 * How long the list was last time, kept in the browser. Without it a page opened
 * cold showed one bar and arrived with a dozen rows, which is not a list
 * settling but a list appearing.
 */
const ROWS_KEY = 'branchery-rows';

function rowsToExpect(): number {
    const known = state.worktrees.length;
    if (known > 0) {
        return known;
    }
    const last = Number(recall(ROWS_KEY));

    return Number.isFinite(last) && last > 0 ? last : 1;
}

function rememberRows(): void {
    keep(ROWS_KEY, String(state.worktrees.length));
}
