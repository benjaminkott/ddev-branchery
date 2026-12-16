/**
 * What a page says while its answer is on the way: bars where the shape is
 * already known, a spinner where it is not. `bk-table` draws its own rows.
 *
 * None of it covers the page: an overlay would hold back the part that is
 * already right to say something about the part that is not.
 */

import { html, nothing, type TemplateResult } from 'lit';
import { t } from '../state.js';

/** A wait with no shape to it, held back for as long as a fast answer takes. */
export function waiting(): TemplateResult {
    return html`<bk-text class="branchery-waiting" muted role="status"
        ><bk-spinner slot="start"></bk-spinner>${t('detail.loading')}</bk-text
    >`;
}

/** One line of something, where the line is known before what it says is. */
export function bar(slot: string | typeof nothing = nothing): TemplateResult {
    return html`<bk-skeleton class="branchery-bar" slot=${slot}></bk-skeleton>`;
}
