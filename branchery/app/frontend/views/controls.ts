/** The controls more than one page draws, each a template. */

import { html, nothing, type TemplateResult } from 'lit';
import { state } from '../state.js';

/** What a field holds, read off the event it fired. */
export function valueOf(event: Event): string {
    return (event.currentTarget as unknown as { value: string }).value;
}

/** A way out of the page: an anchor, so the middle click is the browser's own. */
export function wayOut(url: string, label: string, slot: string | typeof nothing = nothing): TemplateResult {
    return html`<bk-button slot=${slot} href=${url} target="_blank" icon-end="external">${label}</bk-button>`;
}

/**
 * The same control for an address the machine answers rather than a page -- an
 * editor, and whatever a project puts beside one.
 *
 * The browser is not allowed to lead: a navigation to a scheme it does not
 * serve leaves the document with nowhere to go, which closes a window that was
 * opened for this page. The `href` stands so the address can still be copied.
 */
export function wayToMachine(url: string, label: string): TemplateResult {
    return html`<bk-button
        size="sm"
        href=${url}
        @click=${(event: Event) => {
            event.preventDefault();
            handOver(url);
        }}
        >${label}</bk-button
    >`;
}

/** Through a frame beside the document, taken away again once it has led. */
export function handOver(url: string): void {
    const frame = document.createElement('iframe');
    frame.style.display = 'none';
    document.body.append(frame);
    frame.src = url;
    window.setTimeout(() => frame.remove(), 2000);
}

/**
 * One answer of a few. A short set is laid out whole, because a step that asks
 * one question should show what the answers are; past roughly six it stops being
 * scannable and folds into a list.
 */
export function choice(
    options: readonly { value: string; label: string; hint?: string }[],
    current: string,
    onChange: (value: string) => void,
    legend: string,
): TemplateResult {
    if (options.length > 6) {
        return html`<bk-select label=${legend} value=${current} @change=${(event: Event) => onChange(valueOf(event))}
            >${options.map(
                (option) =>
                    html`<option value=${option.value} data-description=${option.hint ?? nothing}>
                        ${option.label}
                    </option>`,
            )}</bk-select
        >`;
    }

    return html`<bk-radio-group
        label=${legend}
        value=${current}
        @change=${(event: Event) => onChange(valueOf(event))}
        >${options.map(
            (option) =>
                html`<bk-radio value=${option.value} description=${option.hint ?? nothing}>${option.label}</bk-radio>`,
        )}</bk-radio-group
    >`;
}

/** A part of a page under its own name, with what can be done to it at the end of that line. */
export function section(heading: string, body: unknown, end: unknown = nothing): TemplateResult {
    return html`<section>
        <bk-stack>
            <bk-bar><bk-text variant="h2" level="2">${heading}</bk-text>${end}</bk-bar>
            ${body}
        </bk-stack>
    </section>`;
}

/** A moment as its distance from now, which moves on by itself; the date is a hover away. */
export function ago(seconds: number, slot: string | typeof nothing = nothing): TemplateResult {
    return html`<bk-time-relative slot=${slot} .datetime=${seconds * 1000}></bk-time-relative>`;
}

/** What went wrong, where the answer should have stood. */
export function trouble(said: string): TemplateResult {
    return html`<bk-alert tone="warning" variant="soft">${said}</bk-alert>`;
}

/** The last press failed; said at the top of whatever page it was made on. */
export function lastError(): TemplateResult | typeof nothing {
    return state.error === '' ? nothing : html`<bk-alert live tone="danger" variant="soft">${state.error}</bk-alert>`;
}

/** A state in a word. */
export function chip(label: string, tone = 'neutral', slot: string | typeof nothing = nothing): TemplateResult {
    return html`<bk-chip slot=${slot} size="sm" tone=${tone}>${label}</bk-chip>`;
}

/** The same on a surface of its own, where it stands beside other cards. */
export function card(heading: string, body: unknown): TemplateResult {
    return html`<bk-card heading=${heading} level="2"><bk-stack>${body}</bk-stack></bk-card>`;
}
