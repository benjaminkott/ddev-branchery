/**
 * The one dialog of this interface, and the way through it. A flow is a sequence
 * of steps written down; each says what it asks, draws its own fields and
 * decides when it may be left.
 *
 * Asking one thing per stage lets each question be asked properly -- the answers
 * can stand as a list to pick from -- at the price of having to tell the reader
 * where they are, which the bar is for.
 *
 * A running operation is staged here too, through
 * `setStage`/`stageBody`/`setFooter`: not a question, so it has no steps.
 */

import { nothing, render, type TemplateResult } from 'lit';
import type { BkButton } from '@bk2k/ui/bk-button.js';
import type { BkDialog } from '@bk2k/ui/bk-dialog.js';
import type { BkInputText } from '@bk2k/ui/bk-input-text.js';
import type { BkProgress } from '@bk2k/ui/bk-progress.js';
import { maybe, query } from '../dom.js';
import { latch } from '../rules/inflight.js';
import { t } from '../state.js';

/** What a step reaches back for while it is on the stage. */
export interface StepControl {
    /** Re-read the answers, so the forward button follows what `ready` says. */
    update(): void;
}

export interface FlowStep {
    /** A word or two over the bar, not a sentence. */
    label: string;
    /** The question, as the title over the body. */
    heading: string;
    /** One line saying what is decided here, under the title. */
    lead?: string;
    /** A step an earlier answer has made moot is not drawn and is not counted. */
    when?(): boolean;
    /** The body is empty; whatever is put in it is the step. */
    enter(body: HTMLElement, control: StepControl): void;
    /** Whether the step may be left. Without one it always may. */
    ready?(): boolean;
    /**
     * The step is being left. What it set going for itself and nobody else --
     * a question it was about to ask -- is its to call off here.
     */
    leave?(): void;
}

export interface Flow {
    steps: readonly FlowStep[];
    /**
     * The box is measured once for the whole walk, or the buttons move out from
     * under the pointer between one press and the next. Which measure it is,
     * though, is the flow's own: three radio buttons in a box built for a
     * hundred branches is a dialog that is mostly nothing.
     */
    tall?: boolean;
    /** What the forward button says on the last step. */
    finishLabel(): string;
    /**
     * What it hands back is waited for: a second press while it is pending
     * would send the same request twice.
     */
    finish(): unknown;
}

const dialog = query<BkDialog>('#wizard');
const form = query<HTMLFormElement>('#wizForm');
const progress = query<BkProgress>('#wizProgress');
const body = query('#wizBody');
const backButton = query<BkButton>('#wizBack');
const nextButton = query<BkButton>('#wizNext');

/** What the forward button does right now; pressed, or asked for with the return key. */
let onForward: (() => void) | null = null;

let flow: Flow | null = null;
let at = 0;

/** Whether what is on the stage is no longer a question but an operation. */
let staged = false;

/** The last stop's request, while it is on its way. */
const finishing = latch();

const control: StepControl = {
    update: () => paintFooter(),
};

export function runFlow(started: Flow): void {
    flow = started;
    at = 0;
    staged = false;
    size(started.tall === true);
    paintStep();
    openDialog();
}

/**
 * Two of the library's own sizes, and set once: a dialog measured to each stop
 * in turn moves the buttons out from under the pointer between one press and
 * the next. The tall one states its height as well -- see app.css.
 */
function size(tall: boolean): void {
    dialog.size = tall ? 'lg' : 'md';
    dialog.classList.toggle('branchery-dialog--tall', tall);
}

/** The one dialog of this interface, whatever is staged in it. */
export function openDialog(): void {
    if (!dialog.open) {
        dialog.show();
    }
}

export function closeWizard(): void {
    if (dialog.open) {
        dialog.close();
    }
}

/** Whether the stage is on screen at all. */
export function wizardOpen(): boolean {
    return dialog.open;
}

/**
 * The difference matters to whoever else wants to draw there: a running
 * operation followed from a terminal may not draw over a question the reader is
 * in the middle of, and the address moving away closes a question while an
 * operation is not the address's to close.
 */
export function flowOpen(): boolean {
    return dialog.open && flow !== null;
}

/**
 * What is staged is not always what is running -- the dialog can be closed.
 *
 * Answers with the way to stop listening, because a page takes this for as long
 * as it is on screen and there is a new one of those at every address.
 */
export function onWizardClose(listener: () => void): () => void {
    dialog.addEventListener('close', listener);

    return () => dialog.removeEventListener('close', listener);
}

/**
 * What an answer has made moot is gone, and gone from the count as well: a bar
 * measured against a stop the reader will never see is lying about how far
 * there is to go.
 */
function visible(): readonly FlowStep[] {
    return flow === null ? [] : flow.steps.filter((step) => step.when === undefined || step.when());
}

/** The step on the stage is told it is being left, where there is one. */
function leaving(): void {
    visible()[at]?.leave?.();
}

function paintStep(): void {
    const steps = visible();
    const step = steps[at];
    if (!step) {
        return;
    }

    // A click beside a question would throw every answer away.
    dialog.closedby = 'closerequest';
    dialog.heading = step.heading;
    dialog.description = step.lead ?? '';
    paintProgress(steps);

    // Emptied through the renderer rather than around it: a body cleared by
    // hand leaves the renderer holding nodes no longer in the page, and the
    // next stop is drawn against them.
    render(nothing, body);
    step.enter(body, control);
    paintFooter();

    // It waits, because what a step appends may be a component that draws its
    // own markup a tick later.
    window.setTimeout(() => {
        maybe<BkInputText>('bk-input-text', body)?.focus();
    }, 20);
}

/**
 * Which question this is, of how many -- the one being asked counts, so the bar
 * is full on the last of them: the result is a press away, and that is what a
 * full bar says. A flow of one stop is not a sequence and draws nothing.
 */
function paintProgress(steps: readonly FlowStep[]): void {
    progress.hidden = steps.length < 2;
    if (steps.length < 2) {
        return;
    }

    progress.label = t('step.progress', { label: steps[at]?.label ?? '', no: at + 1, total: steps.length });
    progress.max = steps.length;
    progress.value = at + 1;
}

function paintFooter(): void {
    const steps = visible();
    const step = steps[at];
    if (!step || flow === null) {
        return;
    }
    const last = at === steps.length - 1;

    setFooter({
        back: at === 0 ? t('action.cancel') : t('action.back'),
        onBack: backward,
        next: last ? flow.finishLabel() : t('action.next'),
        onNext: forward,
    });
    // After the footer, which clears the state a step may have set on it.
    nextButton.disabled = step.ready?.() === false;
}

function forward(): void {
    const steps = visible();
    const step = steps[at];
    if (!step || flow === null || step.ready?.() === false) {
        return;
    }
    if (at >= steps.length - 1) {
        const started = flow;
        // Once, however often it is asked for while the request is out. The button
        // is put back only where the question is still on the stage.
        const sent = finishing.run(
            () => started.finish(),
            () => {
                if (flow === started && !staged) {
                    paintFooter();
                }
            },
        );
        if (sent) {
            nextButton.disabled = true;
        }

        return;
    }
    leaving();
    at += 1;
    paintStep();
}

function backward(): void {
    if (at === 0) {
        closeWizard();

        return;
    }
    leaving();
    at -= 1;
    paintStep();
}

/** The forward button submits, so a press and a return in a field are one thing. */
form.addEventListener('submit', (event) => {
    event.preventDefault();
    onForward?.();
});

dialog.addEventListener('close', () => {
    leaving();
    flow = null;
    staged = false;
});

export function setFooter(
    options: { back?: string | null; next?: string | null; onBack?: () => void; onNext?: () => void } = {},
): void {
    backButton.hidden = options.back == null;
    backButton.textContent = options.back ?? '';
    backButton.onclick = options.onBack ?? null;
    nextButton.hidden = options.next == null;
    nextButton.textContent = options.next ?? '';
    nextButton.disabled = false;
    onForward = options.onNext ?? null;
}

/**
 * The stage taken over by something that is not a question. There are no steps
 * left to walk then, so the bar goes and the flow with it.
 */
export function setStage(heading: string, lead = ''): void {
    // Only when the stage is taken over: an operation a flow started keeps the
    // size that flow asked for, or the surface would change measure between the
    // last question and the work it set going.
    if (!staged) {
        staged = true;
        if (flow === null) {
            size(false);
        }
    }
    leaving();
    flow = null;
    progress.hidden = true;
    // An operation goes on in the container whatever this dialog does, so there
    // is nothing to lose by closing it.
    dialog.closedby = 'any';
    dialog.heading = heading;
    dialog.description = lead;
}

/**
 * A flow's step is handed the body itself and puts what it likes in it; a stage
 * that is not a question hands over a template and lets the renderer keep what
 * did not change.
 */
export function stageBody(shown: TemplateResult): void {
    render(shown, body);
}
