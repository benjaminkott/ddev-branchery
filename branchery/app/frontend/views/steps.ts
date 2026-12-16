/**
 * The steps an operation consists of, as the dialog shows them while it runs
 * and a worktree's history does afterwards.
 */

import { html, nothing, type TemplateResult } from 'lit';
import { formatSpan } from '../dom.js';
import { t } from '../state.js';
import type { Job, JobStepDetail } from '../types.js';

/** What the container calls an ending, as the list draws it. */
const STATES: Record<Job['status'], string> = {
    running: 'running',
    done: 'done',
    failed: 'error',
    unknown: 'cancelled',
};

export function taskState(status: Job['status']): string {
    return STATES[status];
}

/** The step in hand is open, and so is the one that failed: what it wrote is the reason. */
export function stepList(steps: readonly JobStepDetail[]): TemplateResult {
    return html`<bk-tasks label=${t('detail.steps')}
        >${steps.map(
            (step) => html`
                <bk-tasks-item
                    state=${taskState(step.state)}
                    state-text=${t(`step.state.${step.state}`)}
                    heading=${step.label}
                    ?open=${step.state !== 'done'}
                >
                    <bk-text slot="end" variant="small" muted tabular>${formatSpan(step.seconds)}</bk-text>
                    ${
                        step.output.trim() === ''
                            ? nothing
                            : html`<bk-code
                                  variant="plain"
                                  verbatim
                                  wrap
                                  ansi
                                  ?live=${step.state === 'running'}
                                  .textContent=${step.output.trimEnd()}
                              ></bk-code>`
                    }
                </bk-tasks-item>
            `,
        )}</bk-tasks
    >`;
}
