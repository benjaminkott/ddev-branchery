/** Facts about a thing, a card for each group they are read in. */

import { html, nothing, type TemplateResult } from 'lit';
import { t } from '../state.js';
import type { Cut } from '../types.js';
import { wayToMachine } from './controls.js';
import { bar } from './waiting.js';

export interface Fact {
    label: string;
    value: string;
    /** Whether it is a value that ends up somewhere else. */
    copy?: boolean;
    /**
     * Whether it is read rather than typed. A branch, a path and a database name
     * are what a terminal is handed; a sentence in mono is one the reader goes
     * looking for somewhere to paste.
     */
    said?: boolean;
    /** Not measured yet; the row stands, so that nothing moves when it is. */
    waiting?: boolean;
    /** Where the value leads, for a row that states an address. */
    href?: string;
    /** What opens the value on the reader's own machine -- see wayToMachine. */
    opens?: { href: string; label: string }[];
}

/** Facts of one kind, under the name of what they have in common. */
export interface FactGroup {
    title: string;
    facts: Fact[];
    /** The press these rows are about: a reader looks for it where its outcome is stated. */
    press?: TemplateResult | typeof nothing;
}

/** A group of them, or nothing at all where it has no rows. */
export function shownGroup(group: FactGroup): TemplateResult | typeof nothing {
    if (group.facts.length === 0) {
        return nothing;
    }

    return html`<bk-card heading=${group.title} level="2">
        ${
            group.facts.every((fact) => fact.href !== undefined)
                ? html`<bk-item-group divided label=${group.title}>${group.facts.map(address)}</bk-item-group>`
                : html`<bk-facts layout="rows">${group.facts.map(shownFact)}</bk-facts>`
        }
        ${group.press ?? nothing}
    </bk-card>`;
}

/** The whole row is the way there, and what it leads to stands under its name. */
function address(fact: Fact): TemplateResult {
    return html`<bk-item href=${fact.href ?? ''} target="_blank" overflow="ellipsis" description=${fact.value}
        >${fact.label}${copy(fact, 'end')}</bk-item
    >`;
}

function shownFact(fact: Fact): TemplateResult {
    return html`<bk-facts-item label=${fact.label}
        >${
            fact.waiting === true
                ? bar()
                : fact.said === true
                  ? html`<bk-text variant="small">${fact.value}</bk-text>`
                  : html`<bk-text variant="small" mono>${fact.value}</bk-text>`
        }${
            fact.opens === undefined || fact.opens.length === 0
                ? nothing
                : html`<bk-cluster>${fact.opens.map((opens) => wayToMachine(opens.href, opens.label))}</bk-cluster>`
        }${fact.copy === true ? copy(fact, 'actions') : nothing}</bk-facts-item
    >`;
}

/** Named after what it copies: "Copy" four times in a column names none of them. */
function copy(fact: Fact, slot: string): TemplateResult {
    return html`<bk-button-copy
        slot=${slot}
        size="sm"
        value=${fact.href ?? fact.value}
        label=${t('action.copyOf', { label: fact.label })}
    ></bk-button-copy>`;
}

/**
 * What this branch has of its own and what the base gained meanwhile -- the
 * second being the reason to rebase, and invisible everywhere but in a graph.
 */
export function sinceBase(base: Cut): string {
    return [
        base.own > 0 ? t('detail.ownCommits', { count: base.own }) : t('detail.ownNone'),
        ...(base.moved > 0 ? [t('table.baseMoved', { base: base.branch, count: base.moved })] : []),
    ].join(' · ');
}
