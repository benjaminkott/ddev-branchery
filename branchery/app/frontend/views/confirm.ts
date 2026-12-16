/**
 * Asks back before consequential steps. A dialog of its own instead of the
 * library's `confirmDialog()`, which takes one sentence: here the affected
 * worktree, its database and the commits on it are listed.
 */

import { html, nothing, render, type TemplateResult } from 'lit';
import type { BkDialog } from '@bk2k/ui/bk-dialog.js';
import { query } from '../dom.js';
import { t } from '../state.js';

export interface ConfirmOptions {
    title: string;
    message: string;
    /**
     * What the answer is about, as facts rather than prose: a worktree name and
     * a database name are identifiers, read letter by letter, and prose is the
     * one place where that does not work.
     */
    facts?: { label: string; value: string }[];
    /**
     * What is about to be lost that the reader may not have in mind. It stands
     * over the facts, marked, being the one line that might change the answer.
     */
    warning?: string;
    confirmLabel: string;
}

const dialog = query<BkDialog>('#confirm');

/** Every question here ends in something being gone, so each is an alert: the focus starts on Cancel. */
export function askConfirm(options: ConfirmOptions): Promise<boolean> {
    dialog.heading = options.title;
    render(said(options), dialog);
    dialog.show();

    return new Promise((resolve) => {
        dialog.addEventListener('close', () => resolve(dialog.returnValue === 'confirm'), { once: true });
    });
}

/** The question, and everything the reader needs in order to answer it. */
function said(options: ConfirmOptions): TemplateResult {
    return html`<bk-stack>
            <p>${options.message}</p>
            ${
                options.warning === undefined
                    ? nothing
                    : html`<bk-alert tone="warning" variant="soft">${options.warning}</bk-alert>`
            }
            ${
                options.facts === undefined || options.facts.length === 0
                    ? nothing
                    : html`<bk-facts layout="rows"
                          >${options.facts.map(
                              (fact) =>
                                  html`<bk-facts-item label=${fact.label}
                                      ><bk-text variant="small" mono>${fact.value}</bk-text></bk-facts-item
                                  >`,
                          )}</bk-facts
                      >`
            }
        </bk-stack>
        <bk-button slot="footer" data-close value="cancel">${t('action.cancel')}</bk-button>
        <bk-button slot="footer" data-close value="confirm" variant="solid" tone="danger"
            >${options.confirmLabel}</bk-button
        >`;
}
