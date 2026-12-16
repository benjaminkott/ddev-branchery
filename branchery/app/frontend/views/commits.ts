/**
 * What is on a branch, newest first -- the same list on a worktree's page and
 * on a branch's. Only where the commits are read from and where a subject leads
 * differ, so those are handed in.
 *
 * Drawn on a line, which is what makes a list of subjects read as a history
 * rather than as rows, and what a colour on it can say something about.
 */

import { html, nothing, type TemplateResult } from 'lit';
import type { Reading } from '../rules/reading.js';
import { t } from '../state.js';
import type { Commit, Commits } from '../types.js';
import { ago, chip, trouble as said } from './controls.js';
import { bar } from './waiting.js';

/** The container's own page size, `ApiController::COMMIT_PAGE`: the list waits at the height it arrives at. */
const PAGE = 10;

function waitingCommits(): TemplateResult {
    return html`<bk-timeline label=${t('detail.commitsHeading')}
        >${Array.from(
            { length: PAGE },
            () => html`<bk-timeline-item>${bar('heading')}${bar('description')}</bk-timeline-item>`,
        )}</bk-timeline
    >`;
}

function commitLine(read: Commits, href: (sha: string) => string, first: unknown): TemplateResult {
    return html`<bk-timeline label=${t('detail.commitsHeading')}
        >${first}${read.commits.map((commit, at) => {
            // Where the branch's own work ends: the first commit below the cut
            // carries the base's name, which a graph says with a lane.
            const cut = !commit.own && (at === 0 || read.commits[at - 1]?.own === true);

            return entry(commit, href(commit.sha), cut ? read.base : null);
        })}</bk-timeline
    >`;
}

/** The subject leads into the commit and the hash out to the forge. */
function entry(commit: Commit, href: string, base: string | null): TemplateResult {
    return html`<bk-timeline-item tone=${tone(commit)}>
        <bk-cluster slot="heading"
            ><bk-link variant="title" href=${href}
                ><bk-text variant="inherit" ?muted=${!commit.own}>${commit.subject}</bk-text></bk-link
            >${commit.pushed ? nothing : chip(t('detail.notPushed'), 'warning')}${
                base === null ? nothing : chip(base)
            }</bk-cluster
        >
        <bk-text slot="description" variant="small" muted
            >${commit.author} ·
            ${
                commit.url === null
                    ? html`<bk-text variant="inherit" mono>${commit.sha}</bk-text>`
                    : html`<bk-link variant="quiet" href=${commit.url} target="_blank"
                          ><bk-text variant="inherit" mono>${commit.sha}</bk-text></bk-link
                      >`
            }</bk-text
        >
        ${ago(commit.when, 'end')}
    </bk-timeline-item>`;
}

/** What is only here, what is the branch's own, and what was there before it. */
function tone(commit: Commit): string {
    if (!commit.pushed) {
        return 'warning';
    }

    return commit.own ? 'accent' : 'neutral';
}

/**
 * A log is as long as a project is old, so what is behind the last row is asked
 * for by somebody who read to the bottom. A read that failed is said here rather
 * than in place of the list: the commits already on the page are still true.
 */
function olderCommits(read: Commits, why: string, reading: boolean, more: () => void): TemplateResult {
    return html`${why === '' ? nothing : said(`${t('detail.commitsFailed')} ${why}`)}${
        read.more
            ? html`<bk-cluster
                  ><bk-button variant="ghost" ?loading=${reading} @click=${more}
                      >${t('detail.olderCommits')}</bk-button
                  ></bk-cluster
              >`
            : nothing
    }`;
}

/**
 * Both pages that draw this list kept the same record and read it the same way,
 * and two copies of one rule had drifted already: a read that failed was still
 * said over the next subject on one of them.
 *
 * What differs between the pages is where the commits are read from and where a
 * subject leads, so those are handed in.
 */
export interface CommitLog {
    /** Whose commits are wanted: a worktree on one page, a branch on the other. */
    about(name: string): void;
    /** What has arrived about this subject, or null before anything has. */
    of(name: string): Commits | null;
    /**
     * What came instead of the list, where nothing came -- or the empty string,
     * which is every other state including a read that failed with rows already
     * on the page.
     */
    trouble(name: string): string;
    /**
     * The shape it will have, or the commits and the way further back. `first` is
     * what stands over them on the same line: what is not a commit yet.
     */
    body(name: string, href: (sha: string) => string, first?: unknown): TemplateResult;
    /** The subject was worked on, so what was read about it is no longer true. */
    forget(name: string): void;
}

/** What one page keeps of the commits it is showing. */
interface Held {
    name: string;
    commits: Commits | null;
    trouble: string;
    reading: boolean;
}

export function commitLog(
    ask: (name: string, skip: number) => Promise<Commits>,
    reading: Reading,
    again: () => void,
): CommitLog {
    let held: Held = empty('');

    /**
     * What has been read stays read: a list that answered by replacing itself
     * would land the reader back at the top.
     */
    async function page(name: string, skip: number): Promise<void> {
        if (skip > 0 && held.name === name) {
            // Said before the answer is here, and only for the press that asked: the
            // first page is read while the page is being drawn.
            held = { ...held, reading: true, trouble: '' };
            again();
        }
        await reading(
            () => ask(name, skip),
            () => held.name === name,
            (read, trouble) => {
                const behind = skip > 0 ? (held.commits?.commits ?? []) : [];
                held = {
                    name,
                    commits: read === null ? held.commits : { ...read, commits: [...behind, ...read.commits] },
                    trouble,
                    reading: false,
                };
            },
        );
    }

    return {
        about(name) {
            if (held.name === name) {
                return;
            }
            held = empty(name);
            void page(name, 0);
        },
        of: (name) => (held.name === name ? held.commits : null),
        trouble: (name) =>
            held.name === name && held.commits === null && held.trouble !== ''
                ? `${t('detail.commitsFailed')} ${held.trouble}`
                : '',
        body(name, href, first = nothing) {
            const read = held.name === name ? held.commits : null;
            if (read === null) {
                return waitingCommits();
            }

            return html`${commitLine(read, href, first)}
                ${olderCommits(read, held.trouble, held.reading, () => void page(name, read.commits.length))}`;
        },
        forget(name) {
            if (held.name === name) {
                held = empty('');
            }
        },
    };
}

function empty(name: string): Held {
    return { name, commits: null, trouble: '', reading: false };
}
