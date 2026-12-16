/**
 * One commit, in full: the page behind a subject, which raises exactly the
 * question it cannot answer.
 *
 * It has an address of its own -- #/w/<name>/c/<sha>, or #/b/<branch>/c/<sha>
 * for a commit read on a branch that has no worktree -- and that address
 * outlives the branch: a sha this checkout no longer carries is a page saying
 * so. One repository holds the object, so the way back is what differs.
 *
 * The changes themselves are a door each.
 */

import { html, nothing, type TemplateResult } from 'lit';
import { api } from '../api.js';
import { reader } from '../rules/reading.js';
import { errorSentence, state, t } from '../state.js';
import { aside, readInto } from '../rules/aside.js';
import type { CommitDetail } from '../types.js';
import { backTo } from './back.js';
import { waiting } from './waiting.js';
import { ago, card, chip, trouble as said, wayOut } from './controls.js';
import { type Diffs, fileList } from './files.js';
import { View } from './view.js';

/**
 * The checkout and the hash together: the same commit read on another branch is
 * another page, with another way back.
 */
function keyOf(name: string, sha: string): string {
    return `${name}\u001f${sha}`;
}

export class CommitView extends View {
    /** Where the reader came in: the worktree, or the empty name for a branch. */
    name = '';

    sha = '';

    /** The branch it was read on, where it was read on one rather than in a worktree. */
    branch = '';

    /**
     * Kept until another is opened. A commit does not change, so nothing here is
     * ever read a second time for the same sha; what makes it stale is the reader
     * going somewhere else.
     */
    private readonly read = aside<CommitDetail>();

    /** The change in each file the reader opened, and whether the rest are shown. */
    private diffs: Diffs = new Map();

    private all = false;

    private readonly reading = reader(errorSentence, () => this.requestUpdate());

    /** The checkout it is read out of, which for a branch is the project's own. */
    private get of(): string {
        return this.branch === '' ? this.name : state.projectName;
    }

    override willUpdate(): void {
        const of = this.of;
        if (this.read.about(keyOf(of, this.sha))) {
            this.diffs = new Map();
            this.all = false;
            void this.readCommit(of, this.sha);
        }
    }

    /**
     * Where the reader came in: the worktree the commit was read in, or the branch.
     * Not the checkout it was read out of -- for a branch that is the project,
     * which is a page the reader never saw.
     */
    override render(): TemplateResult {
        const of = this.of;
        const commit = this.read.of(keyOf(of, this.sha));

        const trouble = this.read.trouble(keyOf(of, this.sha));

        return html`<bk-grid cols="1">
            <bk-page-header>
                ${
                    this.branch === ''
                        ? backTo(this.name, `#/w/${encodeURIComponent(this.name)}`)
                        : backTo(this.branch, `#/b/${encodeURIComponent(this.branch)}`)
                }
                ${commit === null ? html`<span slot="heading">${this.sha}</span>` : head(commit)}
            </bk-page-header>
            ${
                commit !== null
                    ? this.page(of, commit)
                    : trouble === ''
                      ? waiting()
                      : said(`${t('detail.commitFailed')} ${trouble}`)
            }
        </bk-grid>`;
    }

    private page(of: string, commit: CommitDetail): TemplateResult {
        return html`<bk-grid ratio="3:2" align="start">
            <bk-grid cols="1">
                ${
                    commit.body === ''
                        ? nothing
                        : html`<bk-card
                              ><bk-text class="branchery-message" mono variant="small" overflow="pre"
                                  >${commit.body}</bk-text
                              ></bk-card
                          >`
                }
                ${this.touched(of, commit)}
            </bk-grid>
            ${about(of, commit, this.branch)}
        </bk-grid>`;
    }

    /** A merge has nothing here, which is git's own answer to what a merge changed. */
    private touched(of: string, commit: CommitDetail): TemplateResult {
        return commit.files.length === 0
            ? card(t('detail.touchedNothingHeading'), html`<bk-text muted>${t('detail.touchedNothing')}</bk-text>`)
            : card(
                  t('detail.touched', { count: commit.files.length }),
                  fileList({
                      files: commit.files,
                      diffs: this.diffs,
                      ask: (path) => void this.readDiff(of, commit.sha, path),
                      all: this.all,
                      showAll: () => {
                          this.all = true;
                          this.requestUpdate();
                      },
                  }),
              );
    }

    /** Whether an answer about a commit is still wanted: this one, still on the page. */
    private stillReading(of: string, sha: string): boolean {
        return this.read.stillOn(keyOf(of, sha));
    }

    private async readCommit(name: string, sha: string): Promise<void> {
        await readInto(this.read, keyOf(name, sha), () => api.commit(name, sha), this.reading);
    }

    private async readDiff(of: string, sha: string, path: string): Promise<void> {
        // Emptied first, so a change asked for again says it is being read.
        this.diffs.set(path, { read: null, trouble: '' });
        this.requestUpdate();
        await this.reading(
            () => api.commitDiff(of, sha, path),
            () => this.stillReading(of, sha),
            (read, trouble) => this.diffs.set(path, { read, trouble }),
        );
    }
}

customElements.define('branchery-commit', CommitView);

function head(commit: CommitDetail): TemplateResult {
    return html`<span slot="heading">${commit.subject}</span>
        ${commit.pushed ? nothing : chip(t('detail.notPushed'), 'warning', 'badges')}
        <bk-text slot="meta" variant="small" muted>${commit.author} · ${ago(commit.when)}</bk-text>
        ${commit.url === null ? nothing : wayOut(commit.url, t('detail.commitAtForge'), 'actions')}`;
}

/**
 * The whole hash and not the short one: what is taken from here is pasted after
 * "git show" or into a forge's search, and how far this repository abbreviates
 * is not how far the next one does. A parent is read where this one was.
 */
function about(of: string, commit: CommitDetail, branch: string): TemplateResult {
    const at = branch === '' ? `#/w/${encodeURIComponent(of)}` : `#/b/${encodeURIComponent(branch)}`;

    return html`<bk-card heading=${t('table.commit')} level="2">
        <bk-facts layout="rows">
            <bk-facts-item label=${t('detail.hash')}
                ><bk-text mono variant="small" overflow="ellipsis">${commit.id}</bk-text
                ><bk-button-copy
                    slot="actions"
                    size="sm"
                    value=${commit.id}
                    label=${t('action.copyOf', { label: t('detail.hash') })}
                ></bk-button-copy
            ></bk-facts-item>
            ${
                commit.parents.length === 0
                    ? nothing
                    : html`<bk-facts-item label=${t('detail.parents')}
                          ><bk-cluster
                              >${commit.parents.map(
                                  (parent) =>
                                      html`<bk-link href=${`${at}/c/${parent}`}
                                          ><bk-text mono variant="small">${parent}</bk-text></bk-link
                                      >`,
                              )}</bk-cluster
                          ></bk-facts-item
                      >`
            }
        </bk-facts>
    </bk-card>`;
}
