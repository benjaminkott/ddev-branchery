/** Entry point: wires the shell up with state and views. */

// First, because the dialogs are reached for as their modules load.
import './ui.js';
import { html, nothing, render as paint, type TemplateResult } from 'lit';
import { getTheme, initTheme, setTheme, type Theme } from '@bk2k/ui/theme.js';
import type { BkButton } from '@bk2k/ui/bk-button.js';
import type { BkDialog } from '@bk2k/ui/bk-dialog.js';
import type { BkMenu } from '@bk2k/ui/bk-menu.js';
import type { JobHandlers, RunningJob, TrackedJob } from './types.js';
import { query } from './dom.js';
import { loadLanguages } from './i18n.js';
import { refresh, setError, setLanguage, state, subscribe, t } from './state.js';
import { currentRoute, onRoute, type Route } from './router.js';
import { afterWizard, stillOn, wizardAsked } from './rules/routes.js';
import { operationEnded } from './ended.js';
import { View } from './views/view.js';
// The pages, for the elements they define. Which of them is open is decided in
// one template below, and nothing here knows what any of them keeps.
import './views/overview.js';
import './views/commit.js';
import './views/worktree.js';
import './views/branch.js';
import { watchJob } from './views/progress.js';
import { closeWizard, flowOpen, onWizardClose, wizardOpen } from './views/wizard.js';
import { openCreate } from './views/create.js';
import { openPalette, paintPalette } from './views/palette.js';

const handlers: JobHandlers = {
    // Without a kind the operation is asked what it is -- the case when the
    // page is opened onto one that was already running.
    onJob(job: string, expected: string | null = null, kind = null): void {
        watchJob(job, expected, kind, ended);
    },
};

/**
 * An operation is over. The page follows from the store; what a page keeps of
 * its own about that worktree is no longer true, and whoever is on screen and
 * cares hears it -- said as an event, so that this does not have to know which
 * pages there are.
 */
function ended(job: TrackedJob): void {
    const about = job.expected ?? job.subject;
    if (about !== '') {
        operationEnded(about);
    }
}

/**
 * What upgrading is, as one line to paste: a command a reader has to pick out of
 * prose is one they retype and mistype.
 */
const UPGRADE = 'ddev add-on get benjaminkott/ddev-branchery && ddev restart';

/**
 * The notes over the page. They belong to the shell rather than to a page,
 * being about the project and not about a worktree.
 */
function notices(): TemplateResult[] {
    const { exposed, recipeProblem, updateAvailable } = state;

    return [
        ...(state.unreachable
            ? [
                  html`<bk-alert live tone="warning" variant="soft"
                      >${t('error.unreachable')}<bk-button slot="actions" size="sm" @click=${() => void refresh()}
                          >${t('action.tryAgain')}</bk-button
                      ></bk-alert
                  >`,
              ]
            : []),
        // The API asks nobody who they are, and that is right only while the port
        // is the developer's own machine's. Saying where that stopped being true
        // is all this application can do about it.
        ...(exposed === null
            ? []
            : [
                  note(
                      'warning',
                      t('exposed.heading'),
                      t(exposed === 'router' ? 'exposed.router' : 'exposed.container'),
                  ),
              ]),
        // Under nginx the project's own rewrite rules never reach a worktree,
        // which is otherwise discovered as a 404 in one.
        ...(state.webserver.startsWith('nginx') ? [note('warning', t('webserver.heading'), t('webserver.nginx'))] : []),
        // Quoted, because "the recipe is wrong" without saying where sends the
        // reader to read the whole file.
        ...(recipeProblem === null ? [] : [note('warning', t('error.recipe'), recipeProblem)]),
        // A container keeps the image it was made from, so an updated project goes
        // on serving the one it had, and the page looks exactly as it did.
        ...(state.updateWaiting ? [note('info', t('update.waiting'), t('update.how'))] : []),
        ...(updateAvailable === null
            ? []
            : [
                  note(
                      'info',
                      t('update.available', { version: updateAvailable }),
                      html`<bk-lines
                          ><span>${t('update.fetch')}</span
                          ><bk-cluster
                              ><bk-text mono variant="small">${UPGRADE}</bk-text
                              ><bk-button-copy
                                  size="sm"
                                  value=${UPGRADE}
                                  label=${t('update.command')}
                              ></bk-button-copy></bk-cluster
                      ></bk-lines>`,
                  ),
              ]),
        // Nothing is guessed, so a project with no configuration gets a checkout
        // and nothing installed -- a terrible thing to discover.
        ...(state.unconfigured ? [note('info', t('error.unconfigured'), t('error.unconfiguredHow'))] : []),
    ];
}

function note(tone: 'info' | 'warning', heading: string, body: unknown): TemplateResult {
    return html`<bk-alert live tone=${tone} heading=${heading}>${body}</bk-alert>`;
}

function paintNotices(): void {
    const box = query('#notices');
    const shown = notices();
    box.hidden = shown.length === 0;
    paint(shown, box);
}

/**
 * The whole address and not only the kind of page it names: pressing a parent
 * leads from one commit to another, which is a page like any other.
 */
let shown: Route = currentRoute();

/**
 * While an operation runs the stage belongs to the progress dialog and nothing
 * behind it is redrawn: the reader is watching the dialog, and a page
 * rebuilding underneath it is movement nobody asked for.
 */
function render(route: Route = currentRoute()): void {
    // Only while the dialog is actually on top: otherwise a provisioning in
    // one worktree would hold the whole page still while another finished.
    if (wizardOpen()) {
        return;
    }
    // Another page, rather than the one on screen drawn again.
    const arrived = !stillOn(route, shown);
    // A page is read from its top. Only what is written into the document
    // changes here, so the browser scrolls nothing back by itself -- and a
    // worktree opened from the foot of a long list was drawn under the fold.
    if (arrived) {
        window.scrollTo(0, 0);
    }
    shown = route;
    paintHeader();
    paintPalette(handlers);
    paintNotices();
    watchTheOthers();

    draw(route);
    if (arrived) {
        land();
    }
}

function draw(route: Route): void {
    const main = query<HTMLElement>('#main');
    paint(opened(route), main);
    // What the shell decides to draw, it draws -- see View.drawNow().
    for (const page of main.children) {
        if (page instanceof View) {
            page.drawNow();
        }
    }
}

/**
 * Which page is open, and the whole of what the shell knows about any of them.
 *
 * A page is an element: put here it begins and taken away it ends, so an answer
 * it was waiting for is dropped by the page itself rather than by a
 * `leaveWorktree()` here -- which was a list of three that a fourth page had to
 * be added to, in three places, or it went on answering for a reader who had
 * gone.
 */
function opened(route: Route): TemplateResult {
    if (route.view === 'worktree') {
        return html`<branchery-worktree .name=${route.name} .handlers=${handlers}></branchery-worktree>`;
    }
    if (route.view === 'branch') {
        return html`<branchery-branch .name=${route.name} .handlers=${handlers}></branchery-branch>`;
    }
    if (route.view === 'commit') {
        return html`<branchery-commit
            .name=${route.name}
            .sha=${route.sha}
            .branch=${route.branch}></branchery-commit>`;
    }

    return html`<branchery-overview .handlers=${handlers}></branchery-overview>`;
}

/**
 * Nothing about the document changes when a page is opened here except what
 * stands in it, so the focus stays on a row that is gone and the browser hands
 * it to the body -- whoever reads with a keyboard is then at the top of the
 * document rather than of the page.
 *
 * Reached only this way (`tabindex="-1"`), so it stays out of the tab order and
 * draws no ring. Not on the first draw: the browser has already put the reader
 * at the top of the document.
 */
function land(): void {
    query('#main').focus({ preventScroll: true });
}

/**
 * Which image served this page, learned from the first answer it got.
 */
let served: string | null = null;

/**
 * A restart replaces the container under an open tab, and what is on screen goes
 * on running out of the image that is gone -- an interface a version behind the
 * one answering it, looking exactly like the one that is not. So the page fetches
 * itself again the moment the version stops being the one it was served by.
 *
 * Nothing is lost that was not already the old interface's: an operation runs in
 * the container and outlives the page it was started from.
 */
function reloadWhenReplaced(): void {
    const answering = state.version;
    if (answering === '') {
        return;
    }
    if (served === null) {
        served = answering;

        return;
    }
    if (served !== answering) {
        location.reload();
    }
}

subscribe(() => {
    reloadWhenReplaced();
    render();
});
onRoute((route) => {
    // What went wrong went wrong on the page it was said on: carried over, it
    // stands over something the reader is no longer looking at.
    setError('');
    render(route);
});

let languages: string[] = [];

/**
 * A site of its own rather than a page this interface draws: a reader who has
 * not installed the add-on can be sent to it.
 */
const MANUAL = 'https://benjaminkott.github.io/ddev-branchery/';

/** Beside the language and the length of the list -- see state.ts and overview.ts. */
const THEME_KEY = 'branchery-theme';

const THEMES: readonly { value: Theme; icon: string }[] = [
    { value: 'system', icon: 'contrast' },
    { value: 'light', icon: 'light-mode' },
    { value: 'dark', icon: 'dark-mode' },
];

function paintHeader(): void {
    paint(
        html`<bk-nav-item href="#/" current>${t('nav.worktrees')}</bk-nav-item
            ><bk-nav-item href=${MANUAL} target="_blank">${t('nav.docs')}</bk-nav-item>`,
        query('#nav'),
    );
    query<BkButton>('#find').label = t('palette.label');
    paintLanguagePicker();
    paintThemePicker();
}

/**
 * Each entry names its language in that language, and `lang` is what makes a
 * reader hear "Deutsch" in German rather than in the voice the page is set in.
 */
function paintLanguagePicker(): void {
    const menu = query<BkMenu>('#language');
    menu.hidden = languages.length < 2;
    menu.label = t('app.language');
    paint(
        html`<bk-button slot="trigger" variant="ghost" icon="language" label=${t('app.language')}></bk-button>
            ${languages.map(
                (code) =>
                    html`<bk-menu-item
                        type="radio"
                        name="language"
                        value=${code}
                        lang=${code}
                        ?checked=${code === state.language}
                        >${endonym(code)}</bk-menu-item
                    >`,
            )}`,
        menu,
    );
}

function paintThemePicker(): void {
    const menu = query<BkMenu>('#theme');
    const current = getTheme();
    menu.label = t('theme.label');
    paint(
        html`<bk-button
                slot="trigger"
                variant="ghost"
                icon=${THEMES.find((theme) => theme.value === current)?.icon ?? nothing}
                label=${t('theme.label')}
            ></bk-button>
            ${THEMES.map(
                (theme) =>
                    html`<bk-menu-item
                        type="radio"
                        name="theme"
                        value=${theme.value}
                        icon=${theme.icon}
                        ?checked=${theme.value === current}
                        >${t(`theme.${theme.value}`)}</bk-menu-item
                    >`,
            )}`,
        menu,
    );
}

function endonym(code: string): string {
    try {
        return new Intl.DisplayNames([code], { type: 'language' }).of(code) ?? code.toUpperCase();
    } catch {
        return code.toUpperCase();
    }
}

function chosen(event: Event): string {
    return (event as CustomEvent<{ value: string }>).detail.value;
}

query('#find').addEventListener('click', openPalette);

query('#language').addEventListener('select', (event) => {
    const language = chosen(event);
    if (language === state.language) {
        return;
    }
    // Whatever page is being read, in the other language -- not the list.
    void setLanguage(language).then(() => render());
});

query('#theme').addEventListener('select', (event) => {
    setTheme(chosen(event) as Theme, { storageKey: THEME_KEY });
    paintThemePicker();
});

query<BkDialog>('#wizard').addEventListener('close', () => {
    if (state.job?.status !== 'running') {
        state.job = null;
    }
});

// The page behind the dialog stood still, and what the dialog was about is
// what the page is asked about next. Drawn now, because the look may find
// nothing new to say.
onWizardClose(() => {
    // "#new" was the way in and is not a place to stay: left in the address
    // it reopens the wizard on a reload and again on the way back.
    const address = afterWizard(location.hash);
    if (address !== null) {
        history.replaceState(null, '', address);
    }
    render();
    void refresh(true);
});

/**
 * Whatever happened while the page was not being looked at. The other end of
 * this is a terminal, so the moment the page is looked at again is the moment
 * it should be right.
 *
 * Both events, because neither covers the other: a tab moved to the back is
 * hidden, a window behind the editor is not.
 */
const LOOK_AGAIN = 5000;
let lookedAt = Date.now();

async function catchUp(): Promise<void> {
    const now = Date.now();
    // An operation whose mark still stands in the corner is not one being
    // followed. Not while the dialog is up either: a question the reader is in
    // the middle of is not the moment to take up another operation.
    if (
        document.visibilityState !== 'visible' ||
        state.job?.status === 'running' ||
        wizardOpen() ||
        now - lookedAt < LOOK_AGAIN
    ) {
        return;
    }
    lookedAt = now;

    followOldest(await refresh(true));
}

/**
 * For work already going on when this page arrived: it was started somewhere
 * else, and the reader opened the list to see the list. The oldest, because it
 * is the one closest to having something to say.
 */
function followOldest(running: RunningJob[]): void {
    const oldest = running[0];
    if (oldest !== undefined && state.job?.status !== 'running') {
        watchJob(oldest.id, null, null, ended, false);
    }
}

/**
 * Looking again, at the pace of what is going on: a worktree can start being
 * built from a terminal while this stands open.
 *
 * Quietly, always -- the list stays as it is until there is something different
 * to say. Closely while work is going on, slowly otherwise, since a look costs
 * a second of git and docker. Not while the dialog is up, and not while the
 * page is not being looked at.
 */
const WATCH_BUSY = 2000;
const WATCH_IDLE = 10000;
let watching = false;

function watchTheOthers(): void {
    // Started once and then it keeps itself going: a second chain would start
    // on the first one's answer and the two would divide the interval between
    // them for as long as the page stood open.
    if (watching) {
        return;
    }
    watching = true;

    const again = (): void => {
        // Closely while the dialog is up as well: the reader who leaves it looks
        // at the list next, which would otherwise say nothing about that operation
        // for the length of a slow look. And while the container is away, since
        // "ddev restart" takes seconds.
        const busy = state.runningJobs.length > 0 || wizardOpen() || state.unreachable;
        window.setTimeout(
            () => {
                if (document.visibilityState !== 'visible' || wizardOpen()) {
                    again();

                    return;
                }
                // Drawing follows from the store: what the answer changed is drawn once,
                // on the next frame.
                void refresh(true).then(again);
            },
            busy ? WATCH_BUSY : WATCH_IDLE,
        );
    };
    again();
}

document.addEventListener('visibilitychange', () => void catchUp());
window.addEventListener('focus', () => void catchUp());

/**
 * "#new" opens the wizard, and the address moving away from under a question
 * closes it -- the reader has left. An operation on the stage stays: it is not
 * the address's to close.
 */
function openFromHash(): void {
    if (wizardAsked(location.hash)) {
        openCreate(handlers);

        return;
    }
    if (flowOpen()) {
        closeWizard();
    }
}

window.addEventListener('hashchange', openFromHash);

initTheme(THEME_KEY);

void (async (): Promise<void> => {
    languages = await loadLanguages();
    await setLanguage(languages.includes(state.language) ? state.language : (languages[0] ?? 'en'));
    // Whatever the address asks for, not the list: a page opened straight at a
    // worktree would be given the list first and the worktree a moment later.
    render();
    // The oldest of whatever was already running is followed, so its end is
    // reported and there is a way back into it; the rest are marked on their
    // rows.
    followOldest(await refresh());
    // Before anything is put over it. What the store writes is drawn on the
    // next frame and nothing behind an open dialog is drawn at all -- so a page
    // opened straight at "#new" stood as bars for the whole of the flow,
    // saying "still reading" about a list that had been read.
    render();
    openFromHash();
})();
