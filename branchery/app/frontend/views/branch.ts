/**
 * One branch that nothing is checked out of, answering the question that used to
 * cost a worktree: what is actually on this branch -- four commits or four
 * hundred, cut from what, in the trunk already or not.
 *
 * Not a worktree's page with the fields left empty: there is no address, no
 * database and no build, because none of those exists yet, and drawing them
 * with dashes would say something is missing rather than never made.
 *
 * The one press opens the wizard rather than creating anything.
 */

import { html, nothing, type TemplateResult } from 'lit';
import { api } from '../api.js';
import { formatWhen } from '../dom.js';
import { reader } from '../rules/reading.js';
import { errorSentence, state, t } from '../state.js';
import { aside, readInto } from '../rules/aside.js';
import type { BranchDetail, JobHandlers } from '../types.js';
import { backTo } from './back.js';
import { commitLog } from './commits.js';
import { type FactGroup, shownGroup, sinceBase } from './facts.js';
import { openCreate } from './create.js';
import { card, chip, lastError, trouble as said } from './controls.js';
import { waiting } from './waiting.js';
import { View } from './view.js';

export type BranchHandlers = JobHandlers;

export class BranchView extends View {
    /** Which branch this page is about, out of the address. */
    name = '';

    /** Set by the shell, which is what a press here reaches an operation through. */
    handlers!: BranchHandlers;

    /** What was read about it, and about which branch -- see aside.ts. */
    private readonly read = aside<BranchDetail>();

    private readonly reading = reader(errorSentence, () => this.requestUpdate());

    /** Its commits, read a page at a time -- the same holder the worktree keeps. */
    private readonly log = commitLog(
        (name, skip) => api.branchCommits(name, skip),
        this.reading,
        () => this.requestUpdate(),
    );

    override willUpdate(): void {
        if (this.read.about(this.name)) {
            void this.readBranch(this.name);
        }
        this.log.about(this.name);
    }

    override render(): TemplateResult {
        const name = this.name;
        const branch = this.read.of(name);

        // Where the branch itself could not be read there is nothing to say about
        // its commits either.
        const trouble = this.read.trouble(name);

        return html`<bk-grid cols="1">
            ${lastError()}
            <bk-page-header>
                ${backTo(t('detail.back'), '#/')}
                <span slot="heading">${name}</span>
                ${branch === null ? nothing : marks(branch)}
                ${branch?.tip == null ? nothing : html`${branch.tip.subject}`}
                ${branch === null ? nothing : this.offer(branch)}
            </bk-page-header>
            ${
                trouble !== ''
                    ? said(trouble)
                    : html`<bk-grid ratio="3:2" align="start">
                          ${this.commits(name)}
                          ${branch === null ? waiting() : html`<bk-stack>${groups(branch).map(shownGroup)}</bk-stack>`}
                      </bk-grid>`
            }
        </bk-grid>`;
    }

    /**
     * An address outlives the list it was read in, and offering a second checkout
     * of a branch that has one is offering an operation that will be refused.
     */
    private offer(branch: BranchDetail): TemplateResult | typeof nothing {
        if (heldAt(branch.name) !== null) {
            return nothing;
        }

        return branch.worktree === null
            ? html`<bk-button
                  slot="actions"
                  variant="solid"
                  tone="accent"
                  icon="add"
                  @click=${() => openCreate(this.handlers, branch.name)}
                  >${t('nav.newWorktree')}</bk-button
              >`
            : html`<bk-button
                  slot="actions"
                  variant="solid"
                  tone="accent"
                  href=${`#/w/${encodeURIComponent(branch.worktree)}`}
                  >${t('detail.branchHasWorktree', { name: branch.worktree })}</bk-button
              >`;
    }

    private commits(name: string): TemplateResult {
        const trouble = this.log.trouble(name);

        return card(
            t('detail.commitsHeading'),
            trouble === '' ? this.log.body(name, (sha) => `#/b/${encodeURIComponent(name)}/c/${sha}`) : said(trouble),
        );
    }

    private async readBranch(name: string): Promise<void> {
        await readInto(this.read, name, () => api.branch(name), this.reading);
    }
}

customElements.define('branchery-branch', BranchView);

/**
 * It is in the trunk already, its remote has dropped it, or it is here and
 * nowhere else -- the same three words the list uses.
 */
function marks(branch: BranchDetail): TemplateResult | typeof nothing {
    if (branch.merged) {
        return chip(t('table.merged', { branch: state.project?.branch ?? state.branch }), 'success', 'badges');
    }
    if (branch.gone) {
        return chip(t('table.gone'), 'neutral', 'badges');
    }

    return !branch.onRemote && state.remotes.length > 0 ? chip(t('table.nowhere'), 'warning', 'badges') : nothing;
}

/** Where it is checked out, if in a worktree that is only shown. */
function heldAt(branch: string): string | null {
    return state.foreignWorktrees.find((worktree) => worktree.branch === branch)?.path ?? null;
}

/** Where the branch stands, in the rows the worktree's page says the same in. */
function groups(branch: BranchDetail): FactGroup[] {
    const held = heldAt(branch.name);

    return [
        {
            title: t('detail.repository'),
            facts: [
                ...(held === null ? [] : [{ label: t('detail.checkedOutAt'), value: held }]),
                ...(branch.base === null
                    ? []
                    : [
                          { label: t('detail.base'), value: branch.base.branch },
                          { label: t('detail.sinceBase'), value: sinceBase(branch.base), said: true },
                      ]),
                { label: t('detail.commits'), value: standing(branch), said: true },
                { label: t('detail.moved'), value: formatWhen(branch.when, state.language), said: true },
            ],
        },
    ];
}

/**
 * And, for a branch that is only on the remote, that it is what its own remote
 * has: it tracks nothing because it is the thing tracked.
 */
function standing(branch: BranchDetail): string {
    if (branch.gone) {
        return t('table.gone');
    }
    if (branch.upstream === null) {
        return branch.onRemote ? t('detail.onRemoteOnly') : t('detail.noRemote');
    }

    const apart = [
        ...(branch.ahead !== null && branch.ahead > 0 ? [t('table.unpushed', { count: branch.ahead })] : []),
        ...(branch.behind !== null && branch.behind > 0 ? [t('table.behind', { count: branch.behind })] : []),
    ];

    return apart.length === 0 ? t('detail.inStep') : `${branch.upstream} · ${apart.join(' · ')}`;
}
