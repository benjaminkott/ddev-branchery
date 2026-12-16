/**
 * Putting a worktree back in shape, and the one question that decides what that
 * means.
 *
 * One press and not two: "build it again" and "copy the data" are the same
 * question asked twice -- a reader with a worktree that has gone wrong wants it
 * right, and which of the two does that is what they came here to be told. What
 * the three answers do differs, so each says it: two build the worktree again
 * and differ over its database, the third touches nothing but the database.
 */

import { render } from 'lit';
import { t } from '../state.js';
import type { JobHandlers, Worktree } from '../types.js';
import { choice } from './controls.js';
import { provision, sync } from './operations.js';
import { runFlow, type Flow, type FlowStep } from './wizard.js';

const CHOICES = ['keep', 'fresh', 'data'] as const;

type Choice = (typeof CHOICES)[number];

export function askRebuild(worktree: Worktree, handlers: JobHandlers): void {
    const answers: { choice: Choice } = { choice: 'keep' };

    const flow: Flow = {
        steps: [choiceStep(worktree, answers)],
        // The button says which of the three answers it carries out.
        finishLabel: () => t(`rebuild.${answers.choice}`),
        finish: () =>
            answers.choice === 'data'
                ? sync(worktree, handlers)
                : provision(worktree.name, answers.choice === 'fresh', handlers),
    };

    runFlow(flow);
}

function choiceStep(worktree: Worktree, answers: { choice: Choice }): FlowStep {
    return {
        label: t('rebuild.legend'),
        heading: t('rebuild.heading', { name: worktree.name }),
        lead: t('rebuild.lead'),
        enter(body, control) {
            render(
                choice(
                    CHOICES.map((offered) => ({
                        value: offered,
                        label: t(`rebuild.${offered}`),
                        hint: t(`rebuild.${offered}Hint`),
                    })),
                    answers.choice,
                    (value) => {
                        answers.choice = value as Choice;
                        control.update();
                    },
                    t('rebuild.legend'),
                ),
                body,
            );
        },
    };
}
