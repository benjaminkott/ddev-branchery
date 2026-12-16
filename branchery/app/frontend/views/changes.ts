/**
 * What is uncommitted, on a surface of its own. Unfolded under the heading it
 * hangs from, a dozen paths each able to open a diff pushed the history off the
 * bottom of the page.
 *
 * The surface is all this module is: what has been read, which file is open and
 * where the answer comes from stay with the page that opened it.
 */

import { html, render, type TemplateResult } from 'lit';
import type { BkDialog } from '@bk2k/ui/bk-dialog.js';
import { query } from '../dom.js';
import { t } from '../state.js';

const dialog = query<BkDialog>('#changes');

/** Whose files are on it, and the empty name when it is closed. */
let showing = '';

dialog.addEventListener('close', () => {
    showing = '';
});

/** What is on the surface right now -- nothing, or the worktree it belongs to. */
export function shownChanges(): string {
    return showing;
}

/**
 * Called again for every draw of the page behind it: an operation that ends
 * while it stands open changes what is uncommitted, and a dialog that went on
 * showing what was true when it opened is the worse of the two lies.
 */
export function showChanges(name: string, heading: string, body: TemplateResult): void {
    showing = name;
    dialog.heading = heading;
    render(html`${body}<bk-button slot="footer" data-close>${t('action.close')}</bk-button>`, dialog);
    if (!dialog.open) {
        dialog.show();
    }
}

export function closeChanges(): void {
    if (dialog.open) {
        dialog.close();
    }
}

/**
 * Answers with the way to stop listening: the page that opened it is an element,
 * and there is a new one of those at every address.
 */
export function onChangesClose(listener: () => void): () => void {
    dialog.addEventListener('close', listener);

    return () => dialog.removeEventListener('close', listener);
}
