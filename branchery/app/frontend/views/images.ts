/**
 * A change in an image, which a diff cannot show: the one that was there and
 * the one that is, beside one another and each at the size it actually has.
 *
 * A side that is missing is the image this change added, or the one it deleted.
 * Its frame stays, empty: the pair is what says which of the two happened.
 */

import { html, nothing, type TemplateResult } from 'lit';
import { formatBytes } from '../dom.js';
import { state, t } from '../state.js';
import type { ImageChange, ImageSide } from '../types.js';

export function imagePair(slot: string, path: string, change: ImageChange): TemplateResult {
    return html`<div class="branchery-image" slot=${slot}>
        ${side(change.before, t('detail.imageBefore'), t('detail.imageBeforeAlt', { path }))}
        ${side(change.after, t('detail.imageAfter'), t('detail.imageAfterAlt', { path }))}
    </div>`;
}

function side(shown: ImageSide | null, label: string, said: string): TemplateResult {
    return html`<figure class="branchery-image__side">
        <div class="branchery-image__frame">
            ${
                shown === null
                    ? html`<bk-text variant="small" muted>${t('detail.imageNothing')}</bk-text>`
                    : html`<img class="branchery-image__of" src=${shown.source} alt=${said} />`
            }
        </div>
        <figcaption>
            <bk-text variant="small" strong>${label}</bk-text>
            ${
                shown === null
                    ? nothing
                    : html`<bk-text variant="small" muted tabular>${formatBytes(shown.bytes, state.language)}</bk-text>`
            }
        </figcaption>
    </figure>`;
}
