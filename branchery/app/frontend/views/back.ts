/**
 * The way back, as the press it is: a trail said "All worktrees /
 * feature-checkout", the second half of which is the heading directly under it.
 *
 * One level and not the root: from a commit that is the checkout or the branch
 * it was read on, which is where the reader came in.
 */

import { html, type TemplateResult } from 'lit';

/** For the line over a page's heading, which is where every page has it. */
export function backTo(label: string, href: string): TemplateResult {
    return html`<bk-link slot="breadcrumbs" variant="quiet" href=${href}
        ><bk-cluster nowrap><bk-icon name="arrow-back"></bk-icon>${label}</bk-cluster></bk-link
    >`;
}
