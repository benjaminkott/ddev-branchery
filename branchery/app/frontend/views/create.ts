/**
 * Creating a worktree, one question at a time -- each a stop of its own, so it
 * can be answered by picking from what there is rather than by filling in a
 * field. The database is not among them: there is one server, and the worktree
 * gets a database of its own on it.
 *
 * The answers live in one object the steps write into, and every stop is a
 * template drawn from it. Nothing is remembered in the markup, which is what
 * makes going back and changing an answer work.
 */

import { html, nothing, render, type TemplateResult } from 'lit';
import type { JobHandlers, Preview } from '../types.js';
import { api } from '../api.js';
import { isBranchName, maybe, slug } from '../dom.js';
import { errorSentence, reportError, state, t } from '../state.js';
import { choice, valueOf } from './controls.js';
import { runFlow, type Flow, type FlowStep, type StepControl } from './wizard.js';
import { bar } from './waiting.js';

export type CreateHandlers = Pick<JobHandlers, 'onJob'>;

type Mode = 'branch' | 'fork';

interface Answers {
    mode: Mode;
    /** The branch to check out, or the one to create. */
    branch: string;
    /** Which worktree a new branch starts from; empty is the project checkout. */
    from: string;
    /** The commit a new branch is cut at; empty is where the source stands. */
    base: string;
    /** The directory, where it should not be the one derived from the branch. */
    name: string;
}

/**
 * How to say, on the last stop, what the server said when it refused. Set when
 * that stop is entered and used from the press that leaves it.
 */
let refused: ((said: string) => void) | null = null;

/**
 * Asked once per set of answers, when the summary is entered. Undefined is an
 * answer on its way, null one that did not arrive -- the summary then says what
 * it said before there was anything to ask.
 */
const foreseen = new Map<string, Preview | null>();

/** The questions on their way, so that a summary drawn twice asks once. */
const asking = new Set<string>();

/**
 * The name is typed into the summary and every keystroke is a new question.
 * Asked once the typing pauses: a name of twelve letters is otherwise twelve
 * trips to git and the database, for eleven answers nobody will see.
 */
const TYPING_PAUSE = 300;
let typing: number | undefined;

/** What is written where a branch name is not one, and nothing where it is. */
function malformed(branch: string): string {
    return branch !== '' && !isBranchName(branch) ? t('error.branchName') : '';
}

/**
 * The ones the worktrees stand on, the project's own, and the ones the remote
 * has: every one the server would refuse to cut again. Asked at the field
 * rather than at the end of the walk, where the refusal used to arrive.
 */
function taken(branch: string): boolean {
    return (
        branch === state.branch ||
        state.project?.branch === branch ||
        state.branches.some((free) => free.name === branch) ||
        state.worktrees.some((worktree) => worktree.branch === branch) ||
        state.foreignWorktrees.some((worktree) => worktree.branch === branch)
    );
}

/** The start point is held to the rule a branch name is, which is the one the server holds it to. */
function malformedBase(base: string): string {
    return base !== '' && !isBranchName(base) ? t('error.refName') : '';
}

/** What is wrong with a new branch's name, where something is. */
function refusable(branch: string): string {
    const shape = malformed(branch);
    if (shape !== '') {
        return shape;
    }

    return branch !== '' && taken(branch) ? t('error.branchExists', { branch }) : '';
}

/**
 * The stop is entered even with a branch already picked rather than skipped:
 * what is being created is still a name, a PHP version and a database.
 */
export function openCreate(handlers: CreateHandlers, branch = ''): void {
    const answers: Answers = {
        // Nothing to check out means the question is already answered.
        mode: state.branches.length > 0 ? 'branch' : 'fork',
        branch,
        from: '',
        base: '',
        name: '',
    };

    const derivedName = (): string => answers.name.trim() || slug(answers.branch);

    // The project's own name, which every door would take for the project
    // checkout, or one a worktree already has. A sentence rather than a yes,
    // because the two are not the same trouble.
    const nameTrouble = (): string => {
        const name = derivedName();
        if (name !== '' && name === state.projectName) {
            return t('preview.isProject', { name });
        }

        return state.worktrees.some((worktree) => worktree.name === name) ? t('preview.exists', { name }) : '';
    };

    const flow: Flow = {
        // Its first stop is a list of every branch there is to check out.
        tall: true,
        steps: [modeStep(answers), forkStep(answers), reviewStep(answers, derivedName, nameTrouble)],
        finishLabel: () => (answers.mode === 'fork' ? t('action.fork') : t('action.create')),
        finish: () => create(answers, derivedName(), handlers),
    };

    runFlow(flow);
}

/**
 * The branches stand under the answer they belong to instead of behind it: a
 * stop whose whole content is "now pick one of these" is a click that buys
 * nothing. Where there is no branch to check out the answer is greyed with the
 * reason in its place, rather than taken away.
 */
function modeStep(answers: Answers): FlowStep {
    return {
        label: t('step.mode.label'),
        heading: t('step.mode.heading'),
        lead: t('step.mode.lead'),
        ready: () => answers.mode === 'fork' || isBranchName(answers.branch),
        enter(body, control) {
            const offered = state.branches.length > 0;
            if (!offered) {
                answers.mode = 'fork';
            }

            const draw = (): void => {
                render(
                    html`${
                        offered
                            ? choice(
                                  [
                                      { value: 'branch', label: t('mode.branch'), hint: t('mode.branchHint') },
                                      { value: 'fork', label: t('mode.fork'), hint: t('mode.forkHint') },
                                  ],
                                  answers.mode,
                                  (value) => {
                                      answers.mode = value as Mode;
                                      // The two modes ask for a branch in opposite directions, so an
                                      // answer given under the other one is not an answer to this.
                                      answers.branch = '';
                                      draw();
                                  },
                                  t('step.mode.legend'),
                              )
                            : html`<bk-alert tone="info" variant="soft">${t('mode.branchNone')}</bk-alert>
                                  <bk-text>${t('mode.forkHint')}</bk-text>`
                    }
                    ${answers.mode === 'branch' ? picking(answers, draw) : nothing}`,
                    body,
                );
                control.update();
            };

            draw();
        },
    };
}

/**
 * Typed or picked, and both are the same answer. A name that is one of the
 * branches is a pick, not a filter: narrowing the list to the one just clicked
 * would take the others away when the reader might want them back.
 */
function picking(answers: Answers, draw: () => void): TemplateResult {
    const needle = answers.branch.toLowerCase();
    const picked = state.branches.some((branch) => branch.name === answers.branch);
    const matches = picked
        ? state.branches
        : state.branches.filter((branch) => branch.name.toLowerCase().includes(needle));
    const answer = (event: Event): void => {
        answers.branch = valueOf(event).trim();
        draw();
    };

    return html`<bk-input-text
            type="search"
            icon="search"
            mono
            clearable
            label=${t('field.branch')}
            placeholder=${t('field.branchFilter')}
            error=${malformed(answers.branch)}
            .value=${answers.branch}
            @input=${answer}
            @change=${answer}
        ></bk-input-text>
        ${
            matches.length === 0
                ? html`<bk-text muted>${t('step.branch.noMatch')}</bk-text>`
                : html`<bk-surface bordered class="branchery-picklist"
                      ><bk-listbox
                          aria-label=${t('overview.branches', { count: state.branches.length })}
                          .value=${picked ? answers.branch : ''}
                          .options=${matches.map((branch) => ({
                              value: branch.name,
                              label: branch.name,
                              description: branch.tip?.subject ?? '',
                          }))}
                          @change=${answer}
                      ></bk-listbox
                  ></bk-surface>`
        }`;
}

/** The other way round: a branch that does not exist yet, and where it starts. */
function forkStep(answers: Answers): FlowStep {
    return {
        label: t('step.fork.label'),
        heading: t('step.fork.heading'),
        lead: t('step.fork.lead'),
        when: () => answers.mode === 'fork',
        ready: () =>
            isBranchName(answers.branch) &&
            !taken(answers.branch) &&
            (answers.base === '' || isBranchName(answers.base)),
        enter(body, control) {
            const draw = (): void => {
                render(
                    html`
                    <bk-input-text
                        id="newBranch"
                        mono
                        label=${t('field.newBranch')}
                        placeholder=${t('field.newBranchPlaceholder')}
                        error=${refusable(answers.branch)}
                        .value=${answers.branch}
                        @input=${(event: Event) => {
                            answers.branch = valueOf(event).trim();
                            draw();
                        }}
                    ></bk-input-text>
                    <bk-select
                        label=${t('field.branchFrom')}
                        .value=${answers.from}
                        @change=${(event: Event) => {
                            answers.from = valueOf(event);
                        }}
                    >
                        <option value="">${t('field.branchFromProject', { branch: state.branch })}</option>
                        ${state.worktrees.map(
                            (worktree) => html`<option value=${worktree.name}>${worktree.name}</option>`,
                        )}
                    </bk-select>
                    <bk-input-text
                        id="base"
                        mono
                        optional
                        label=${t('field.base')}
                        hint=${t('field.baseHint')}
                        placeholder=${t('field.basePlaceholder')}
                        error=${malformedBase(answers.base)}
                        .value=${answers.base}
                        @input=${(event: Event) => {
                            answers.base = valueOf(event).trim();
                            draw();
                        }}
                    ></bk-input-text>`,
                    body,
                );
                control.update();
            };

            draw();
        },
    };
}

/**
 * The directory name stands here rather than in a stop of its own: it is the
 * one answer with a good default, and the place to notice it is beside the
 * address it decides.
 */
function reviewStep(answers: Answers, derivedName: () => string, nameTrouble: () => string): FlowStep {
    return {
        label: t('step.review.label'),
        heading: t('step.review.heading'),
        lead: t('step.review.lead'),
        ready: () => derivedName() !== '' && nameTrouble() === '',
        enter(body, control) {
            refused = (said) => drawReview(answers, derivedName, nameTrouble, body, control, said);
            // What the first step of the operation would find, found now: the answer
            // draws the summary again when it arrives.
            void foresee(answers, derivedName(), () => {
                if (maybe('#name') !== null) {
                    drawReview(answers, derivedName, nameTrouble, body, control);
                }
            });
            drawReview(answers, derivedName, nameTrouble, body, control);
        },
        leave() {
            window.clearTimeout(typing);
        },
    };
}

/** The answers as one key, which is what an answer from the container is filed under. */
function keyOf(answers: Answers, name: string): string {
    const fork = answers.mode === 'fork';
    return JSON.stringify([answers.mode, answers.branch, fork ? answers.from : '', fork ? answers.base : '', name]);
}

async function foresee(answers: Answers, name: string, arrived: () => void): Promise<void> {
    const key = keyOf(answers, name);
    // An answer that did not arrive is asked for again the next time the
    // summary is entered: a bad moment remembered as a fact would leave the
    // summary guessing for the rest of the tab's life.
    if (foreseen.get(key) != null || asking.has(key)) {
        return;
    }
    asking.add(key);
    let answer: Preview | null = null;
    try {
        answer = await api.preview({
            mode: answers.mode,
            branch: answers.branch,
            from: answers.from,
            base: answers.base,
            name: answers.name,
        });
    } catch {
        // Nothing to say beforehand: the operation says the same things, one step
        // in.
    } finally {
        asking.delete(key);
    }
    foreseen.set(key, answer);
    arrived();
}

/**
 * Without this the summary asked once, on the way in, and a name typed
 * afterwards was a key nothing ever asked about -- the PHP row stood as a bar
 * for as long as the name differed, and the warnings were about the old one.
 */
function foreseeLater(
    answers: Answers,
    derivedName: () => string,
    nameTrouble: () => string,
    body: HTMLElement,
    control: StepControl,
): void {
    window.clearTimeout(typing);
    typing = window.setTimeout(() => {
        void foresee(answers, derivedName(), () => {
            if (maybe('#name') !== null) {
                drawReview(answers, derivedName, nameTrouble, body, control);
            }
        });
    }, TYPING_PAUSE);
}

/**
 * The error under it is the stop's own -- a name that is taken -- or the
 * server's, where creating was tried and refused: to the reader they are the
 * same thing.
 */
function drawReview(
    answers: Answers,
    derivedName: () => string,
    nameTrouble: () => string,
    body: HTMLElement,
    control: StepControl,
    said = '',
): void {
    const from =
        answers.mode === 'fork' ? state.worktrees.find((worktree) => worktree.name === answers.from) : undefined;
    // Both kinds take the data of what they were cut from. Where there is none
    // the application is installed instead, which only the operation can know.
    // Named by the database that is copied, not by the branch: "copy of
    // master" read as if a branch held data.
    const database = t('preview.databaseCopy', { name: from?.database ?? state.project?.database ?? 'db' });
    const trouble = said !== '' ? said : nameTrouble();
    // The version as the operation's first step reads it, and what that step
    // would stop on. Until the answer is here the row says it is being read.
    const seen = foreseen.get(keyOf(answers, derivedName()));
    // A bar and not the word: it is the last row of a set whose other rows are
    // filled in, so the shape is known and what is missing is one line of it. A
    // word there read as an answer.
    const php =
        seen === undefined
            ? bar()
            : seen === null
              ? from
                  ? from.php
                  : t('preview.phpFromProject')
              : (seen.php ?? t('preview.phpRead', { file: seen.readFrom ?? '' }));

    render(
        html`
        <bk-facts layout="rows">
            ${fact(t('preview.branch'), answers.branch)}
            ${answers.mode === 'fork' && answers.base !== '' ? fact(t('preview.base'), answers.base) : nothing}
            ${fact(t('preview.directory'), `.worktrees/${derivedName()}`)}
            ${fact(t('preview.address'), `https://${slug(derivedName())}.${state.tld}`)}
            <bk-facts-item label=${t('preview.database')}>${database}</bk-facts-item>
            <bk-facts-item label=${t('preview.php')}>${php}</bk-facts-item>
        </bk-facts>
        ${
            /* What the operation would say at its first step, said while there is
              still the chance to not press at all. */
            (seen?.warnings ?? []).map((warning) => html`<bk-alert tone="warning" variant="soft">${warning}</bk-alert>`)
        }
        <bk-input-text
            id="name"
            mono
            optional
            label=${t('field.nameOverride')}
            hint=${t('field.namePlaceholder')}
            placeholder=${slug(answers.branch)}
            error=${trouble}
            .value=${answers.name}
            @input=${(event: Event) => {
                answers.name = valueOf(event).trim();
                drawReview(answers, derivedName, nameTrouble, body, control);
                foreseeLater(answers, derivedName, nameTrouble, body, control);
            }}
        ></bk-input-text>`,
        body,
    );
    control.update();
}

/** An identifier, set as one. */
function fact(label: string, value: string): TemplateResult {
    return html`<bk-facts-item label=${label}><bk-text variant="small" mono>${value}</bk-text></bk-facts-item>`;
}

async function create(answers: Answers, expected: string, handlers: CreateHandlers): Promise<void> {
    const payload: Record<string, string> =
        answers.mode === 'fork'
            ? { mode: 'fork', branch: answers.branch, from: answers.from, base: answers.base, name: answers.name }
            : { mode: 'branch', branch: answers.branch, name: answers.name };

    try {
        const result = await api.createWorktree(payload);
        handlers.onJob(result.job, expected);
    } catch (error) {
        // Said on the summary where it is still on the stage -- the field it draws
        // is the sign of that -- and on the page where the reader has since gone
        // elsewhere: an answer drawn over another step would be a summary
        // appearing in the middle of a question.
        reportError(error);
        if (maybe('#name') !== null) {
            refused?.(errorSentence(error));
        }
    }
}
