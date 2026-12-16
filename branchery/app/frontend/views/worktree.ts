/**
 * One worktree, in full: what it is, what can be done to it, and what has been
 * done to it. It has an address of its own -- #/w/<name> -- so it can be sent
 * to somebody and come back to with the browser's own back button.
 *
 * The page is a template and nothing here reaches into what it drew. What is
 * fetched afterwards is kept on the element and the page drawn again; the parts
 * that did not change are left standing, which is what keeps an opened entry
 * open.
 */

import { html, nothing, type TemplateResult } from 'lit';
import { api } from '../api.js';
import { onOperationEnded } from '../ended.js';
import { type Action, actions, type Offer } from '../rules/actions.js';
import { aside, readInto } from '../rules/aside.js';
import { reader } from '../rules/reading.js';
import { busyWith, errorSentence, state, t } from '../state.js';
import type { Change, DiskUsage, JobHandlers, Worktree } from '../types.js';
import { backTo } from './back.js';
import { closeChanges, onChangesClose, showChanges, shownChanges } from './changes.js';
import { commitLog } from './commits.js';
import { card, lastError, trouble as said, wayOut } from './controls.js';
import { openEdit } from './edit.js';
import { shownGroup } from './facts.js';
import { type Answer, type Diffs, fileList } from './files.js';
import { pastOf } from './history.js';
import { account, discard, pull, remove, restore } from './operations.js';
import { askRebuild } from './rebuild.js';
import { marks } from './rows.js';
import { summaryFacts } from './summary.js';
import { View } from './view.js';
import { waiting } from './waiting.js';

export type WorktreeHandlers = JobHandlers;

/** What is read when asked for, and kept until the reader leaves the page. */
interface Files {
    name: string;
    /**
     * How many the poll said there were when this list was asked for. The
     * checkout goes on changing while the page stands open, and this is what
     * says the list has stopped being about it.
     */
    count: number;
    list: Answer<Change[]>;
    /** Whether they are on the screen. */
    open: boolean;
    all: boolean;
    diffs: Diffs;
}

function fresh(name: string): Files {
    return { name, count: 0, list: { read: null, trouble: '' }, open: false, all: false, diffs: new Map() };
}

export class WorktreeView extends View {
    /** Which worktree this page is about, out of the address. */
    name = '';

    /** Set by the shell, which is what a press here reaches an operation through. */
    handlers!: WorktreeHandlers;

    /** The checkout and database are measured only for the detail page that asks. */
    private readonly usage = aside<DiskUsage>();

    /**
     * Read when asked for and not with the page: a count in the row is what every
     * visit wants, and the paths behind it are a container call the reader asks
     * for by pressing.
     */
    private files: Files = fresh('');

    private readonly reading = reader(errorSentence, () => this.requestUpdate());

    /**
     * Read beside the page like its history: the log is a container call of its
     * own and only the page about one worktree ever wants it.
     */
    private readonly log = commitLog(
        (name, skip) => api.commits(name, skip),
        this.reading,
        () => this.requestUpdate(),
    );

    /** What has been done to this worktree, and what each of those said. */
    private readonly past = pastOf(
        (name) => api.worktreeJobs(name),
        (id) => api.job(id),
        this.reading,
        () => this.requestUpdate(),
    );

    protected override arrived(): void {
        // The dialog is the reader's to close. What it leaves behind is the page's
        // business: the flag that puts it back on the screen at the next draw.
        this.untilLeft(
            onChangesClose(() => {
                this.files.open = false;
                this.requestUpdate();
            }),
        );
        this.untilLeft(onOperationEnded((subject) => this.operationEnded(subject)));
    }

    /**
     * Before anything else: a dialog standing over the page the reader left is a
     * dialog about a worktree they are no longer on. Everything else this page
     * held went out of the document with it.
     */
    protected override left(): void {
        closeChanges();
    }

    /**
     * An operation on the worktree ended: its history has one entry more, and
     * after a discard or a pull its branch carries other commits than the list
     * shows.
     */
    private operationEnded(name: string): void {
        this.past.forget(name);
        this.log.forget(name);
        if (this.files.name === name) {
            // What the operation did is what is uncommitted now. Where the list is on
            // screen it is asked for again rather than dropped: a dialog emptied under
            // the reader says the worktree has nothing when nobody has looked yet.
            const open = shownChanges() === name;
            this.files = fresh(open ? name : '');
            if (open) {
                this.files.open = true;
                void this.readChanges(name);
            }
        }
        this.usage.forget(name);
        if (this.name === name) {
            this.requestUpdate();
        }
    }

    private get worktree(): Worktree | null {
        return worktreeNamed(this.name);
    }

    /**
     * What this page reads beside itself, asked for as soon as it is known which
     * worktree it is about -- which is here rather than on arriving, because the
     * address can change under an element that stays.
     */
    override willUpdate(): void {
        const name = this.name;
        const worktree = this.worktree;

        this.past.about(name);
        // A build that stopped is explained by the operation that stopped it, so
        // that one is read as soon as the history says which it is -- the note over
        // the page said something was missing and nothing about what.
        const failed = worktree?.incomplete === true ? this.past.lastFailed(name) : null;
        if (failed !== null && !this.past.holds(failed.id)) {
            this.past.read(failed.id);
        }
        // Only once there is a worktree to read it about: a page opened straight at
        // an address is drawn before the answer arrives, and marking it read then
        // would mean never reading it at all.
        if (worktree !== null) {
            this.log.about(name);
            this.watchChanges(worktree);
        }
        if (worktree !== null && !worktree.isProject && this.usage.about(name)) {
            void this.readUsage(name);
        }
    }

    override render(): TemplateResult {
        const worktree = this.worktree;

        return worktree === null ? missing(this.name) : this.page(worktree);
    }

    /**
     * What is uncommitted stands over the page rather than in it, so it is put up
     * after the page is drawn and out of the same state.
     */
    override updated(): void {
        if (this.files.name === this.name && this.files.open) {
            showChanges(this.name, t('table.uncommitted'), this.changeList(this.name));
        }
    }

    /**
     * What is being worked on beside what is only looked up: the commits and the
     * history move with every visit, the addresses and the facts are read off at
     * the side.
     */
    private page(worktree: Worktree): TemplateResult {
        const busy = busyWith(worktree.name);

        return html`<bk-grid cols="1">
            ${lastError()} ${this.head(worktree, busy !== undefined)} ${this.notes(worktree, busy)}
            <bk-grid ratio="3:2" align="start">
                <bk-grid cols="1">
                    ${this.commitList(worktree)} ${card(t('detail.history'), this.past.draw(worktree.name))}
                </bk-grid>
                <bk-stack
                    >${summaryFacts(
                        worktree,
                        {
                            value: this.usage.of(worktree.name),
                            trouble: this.usage.trouble(worktree.name),
                        },
                        this.accountPress(worktree, busy !== undefined),
                    ).map(shownGroup)}</bk-stack
                >
            </bk-grid>
        </bk-grid>`;
    }

    private head(worktree: Worktree, busy: boolean): TemplateResult {
        return html`<bk-page-header>
            ${backTo(t('detail.back'), '#/')}
            <span slot="heading">${worktree.name}</span>
            <bk-cluster slot="badges">${busy ? nothing : marks(worktree)}</bk-cluster>
            ${worktree.tip?.subject ?? worktree.branch}
            ${
                /* On the project and not on every worktree: the remote is the same
                  for all of them. */
                worktree.isProject && state.repository !== null
                    ? wayOut(state.repository, t('detail.repository'), 'actions')
                    : nothing
            }
            ${worktree.review === null ? nothing : wayOut(worktree.review, t('detail.review'), 'actions')}
            ${
                worktree.issue === null
                    ? nothing
                    : wayOut(
                          worktree.issue,
                          worktree.issueId === null
                              ? t('detail.issue')
                              : t('detail.issueNumber', { id: worktree.issueId }),
                          'actions',
                      )
            }
            ${
                worktree.isProject
                    ? nothing
                    : actions(worktree)
                          .doing.filter(daily)
                          .map((offer) => this.button(offer, worktree, busy))
            }
            <bk-button
                slot="actions"
                variant="solid"
                tone="accent"
                href=${worktree.url}
                target="_blank"
                icon-end="external"
                >${t('table.openSite')}</bk-button
            >
            ${worktree.isProject ? nothing : this.menu(worktree, busy)}
        </bk-page-header>`;
    }

    /**
     * What is done every day stands in the row; what is decided once or takes
     * something away is in the menu, where no hand lands on the way to something
     * else. What the container would refuse says why it is held.
     */
    private menu(worktree: Worktree, busy: boolean): TemplateResult {
        const plan = actions(worktree);
        const inMenu = [...plan.doing.filter((offer) => !daily(offer)), ...plan.undoing];

        return html`<bk-menu
                slot="actions"
                placement="bottom-end"
                @select=${(event: Event) =>
                    this.press((event as CustomEvent<{ value: string }>).detail.value as Action, worktree)}
            >
                <bk-button
                    slot="trigger"
                    icon="more-horiz"
                    label=${t('table.actionsOf', { name: worktree.name })}
                ></bk-button>
                ${inMenu.map(
                    (offer) =>
                        html`<bk-menu-item
                            value=${offer.action}
                            icon=${offer.action === 'edit' ? 'tune' : offer.action === 'discard' ? 'undo' : 'delete'}
                            tone=${offer.action === 'edit' ? 'neutral' : 'danger'}
                            description=${offer.held === null ? nothing : t(offer.held)}
                            ?disabled=${busy || offer.held !== null}
                            >${t(`table.${offer.action}`)}</bk-menu-item
                        >`,
                )}
            </bk-menu>`;
    }

    private button(offer: Offer, worktree: Worktree, busy: boolean): TemplateResult {
        return html`<bk-button
            slot="actions"
            ?disabled=${busy}
            disabled-reason=${offer.held === null ? nothing : t(offer.held)}
            @click=${() => this.press(offer.action, worktree)}
            >${t(`table.${offer.action}`, { branch: worktree.madeFor ?? '' })}</bk-button
        >`;
    }

    private press(action: Action, worktree: Worktree): void {
        const handlers = this.handlers;
        switch (action) {
            case 'restore':
                return void restore(worktree, handlers);
            case 'pull':
                return void pull(worktree, handlers);
            case 'account':
                return void account(worktree, handlers);
            case 'edit':
                return openEdit(worktree);
            case 'rebuild':
                return askRebuild(worktree, handlers);
            case 'discard':
                return void discard(worktree, handlers, this.log.of(worktree.name));
            case 'remove':
                return void remove(worktree, handlers);
        }
    }

    /** Beside the login it makes -- see summary.ts. */
    private accountPress(worktree: Worktree, busy: boolean): TemplateResult | typeof nothing {
        const offer = actions(worktree).beside[0];

        return offer === undefined
            ? nothing
            : html`<bk-button
                  slot="footer"
                  size="sm"
                  icon="person-add"
                  ?disabled=${busy}
                  @click=${() => this.press(offer.action, worktree)}
                  >${t('table.account')}</bk-button
              >`;
    }

    /** What is being done takes the place of what asks to be done. */
    private notes(worktree: Worktree, busy: string | undefined): TemplateResult {
        if (busy !== undefined) {
            return html`<bk-alert live tone="info" variant="soft" heading=${t('detail.busyHeading')}
                ><bk-spinner slot="icon"></bk-spinner>${t('detail.busy', { doing: busy })}</bk-alert
            >`;
        }

        // The unfinished one first: a worktree whose build never ended has nothing
        // to be behind.
        return html`${
            worktree.incomplete
                ? this.asking('danger', t('detail.unfinishedHeading'), this.stopped(worktree), worktree)
                : nothing
        }${worktree.stale ? this.asking('warning', t('detail.staleHeading'), t('detail.stale'), worktree) : nothing}`;
    }

    /** A state that asks for something, with the press that answers it. */
    private asking(tone: string, heading: string, body: string, worktree: Worktree): TemplateResult {
        return html`<bk-alert tone=${tone} variant="soft" heading=${heading}
            >${body}<bk-button slot="actions" size="sm" @click=${() => askRebuild(worktree, this.handlers)}
                >${t('table.provision')}</bk-button
            ></bk-alert
        >`;
    }

    /** Where the build stopped, once the log that says so has been read. */
    private stopped(worktree: Worktree): string {
        const failed = this.past.lastFailed(worktree.name);
        const at = failed === null ? null : this.past.stoppedIn(failed.id);

        return at === null
            ? t('detail.unfinished')
            : t('detail.unfinishedAt', { no: at.no, step: at.step, reason: at.reason });
    }

    /**
     * What is on this branch, newest first. "1 unpushed" is a count, and it takes
     * the subject to know whether that commit is a fix worth pushing or the
     * leftover of an afternoon.
     */
    private commitList(worktree: Worktree): TemplateResult | typeof nothing {
        const read = this.log.of(worktree.name);
        const trouble = this.log.trouble(worktree.name);
        if (trouble !== '') {
            return card(t('detail.commitsHeading'), said(trouble));
        }
        if (read !== null && read.commits.length === 0 && worktree.changes === 0) {
            return nothing;
        }

        return card(
            t('detail.commitsHeading'),
            this.log.body(
                worktree.name,
                (sha) => `#/w/${encodeURIComponent(worktree.name)}/c/${sha}`,
                worktree.changes === 0 ? nothing : this.uncommitted(worktree),
            ),
        );
    }

    /** On the same line as the commits and over them: what will be the next one. */
    private uncommitted(worktree: Worktree): TemplateResult {
        return html`<bk-timeline-item
            current
            tone="attention"
            heading=${t('table.uncommitted')}
            description=${t('table.files', { count: worktree.changes })}
            ><bk-cluster
                ><bk-button size="sm" @click=${() => this.openFiles(worktree.name)}
                    >${t('detail.showFiles')}</bk-button
                ></bk-cluster
            ></bk-timeline-item
        >`;
    }

    private openFiles(name: string): void {
        if (this.files.name !== name) {
            this.files = fresh(name);
        }
        this.files.open = true;
        if (this.files.list.read === null) {
            void this.readChanges(name);
        }
        this.requestUpdate();
    }

    private changeList(name: string): TemplateResult {
        const list = this.files.list;
        if (list.trouble !== '') {
            return said(`${t('detail.changesFailed')} ${list.trouble}`);
        }
        if (list.read === null) {
            return waiting();
        }
        if (list.read.length === 0) {
            // The surface empties under the reader -- a commit in a terminal while it
            // stands open -- and an empty one says nothing about why.
            return html`<bk-text muted>${t('detail.nothingUncommitted')}</bk-text>`;
        }

        return fileList({
            files: list.read,
            diffs: this.files.diffs,
            ask: (path) => {
                // Emptied first, so a change asked for again says it is being read.
                this.files.diffs.set(path, { read: null, trouble: '' });
                this.requestUpdate();
                void this.readDiff(name, path);
            },
            all: this.files.all,
            showAll: () => {
                this.files.all = true;
                this.requestUpdate();
            },
        });
    }

    /**
     * A checkout goes on changing while this page stands open -- a file saved in
     * an editor, a commit from a terminal -- and the list of what is uncommitted
     * was read once. The count beside it is polled, so it is what says the list
     * has gone old: read again where it is on the screen, and where it is not,
     * dropped so the next press asks.
     *
     * What stands is left standing until the answer is here. Emptied first, the
     * surface says the worktree has nothing for as long as the read takes -- and
     * an open change with it.
     */
    private watchChanges(worktree: Worktree): void {
        if (this.files.name !== worktree.name || this.files.count === worktree.changes) {
            return;
        }
        if (!this.files.open) {
            this.files = fresh('');

            return;
        }
        void this.readChanges(worktree.name);
        for (const path of this.files.diffs.keys()) {
            void this.readDiff(worktree.name, path);
        }
    }

    private async readChanges(name: string): Promise<void> {
        // Said before the asking and not after it: the answer arrives a moment
        // later, and until it does every draw in between would read it again.
        this.files.count = worktreeNamed(name)?.changes ?? 0;
        await this.reading(
            async () => (await api.changes(name)).changes,
            () => this.files.name === name,
            (read, trouble) => {
                this.files.list = { read, trouble };
            },
        );
    }

    private async readDiff(name: string, path: string): Promise<void> {
        await this.reading(
            () => api.changeDiff(name, path),
            () => this.files.name === name,
            (read, trouble) => this.files.diffs.set(path, { read, trouble }),
        );
    }

    private async readUsage(name: string): Promise<void> {
        await readInto(this.usage, name, () => api.worktreeUsage(name), this.reading);
    }
}

customElements.define('branchery-worktree', WorktreeView);

/** What is done every day, as against what is decided once. */
function daily(offer: Offer): boolean {
    return offer.action !== 'edit';
}

/** The project is a worktree here as everywhere else, and it is not in the list. */
function worktreeNamed(name: string): Worktree | null {
    return [state.project, ...state.worktrees].find((entry) => entry?.name === name) ?? null;
}

/**
 * Not there, or not read yet. A page opened straight at a worktree is drawn
 * before the answer about the project arrives, and "there is no such worktree"
 * about one being fetched is a lie the reader remembers.
 *
 * What is drawn instead is the head of the page it is going to be: the way
 * back, and the name, which is in the address and true before anything is read.
 */
function missing(name: string): TemplateResult {
    if (!state.loading && !state.unreachable) {
        return html`<bk-empty-state icon="search-off" level="1" heading=${t('detail.gone', { name })}
            ><bk-button slot="actions" icon="arrow-back" href="#/">${t('detail.back')}</bk-button></bk-empty-state
        >`;
    }

    return html`<bk-grid cols="1">
        <bk-page-header>
            ${backTo(t('detail.back'), '#/')}<span slot="heading">${name}</span>
        </bk-page-header>
        ${waiting()}
    </bk-grid>`;
}
