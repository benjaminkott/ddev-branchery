/**
 * A list of files, each opening onto the change in it -- what is uncommitted in
 * a worktree, and what one commit touched. A diff is read when it is asked for,
 * a commit that touched two hundred files being two hundred answers nobody
 * wants at once.
 *
 * What has been read and where an answer comes from stay with the caller, which
 * is what lets the same list stand on a page and inside a dialog.
 */

import type { CodeDiffFile, CodeDiffLine, CodeDiffLoadDetail } from '@bk2k/ui/bk-code-diff.js';
import { html, nothing, type TemplateResult } from 'lit';
import { byPath } from '../rules/paths.js';
import { t } from '../state.js';
import type { Change, ChangeDiff, DiffLine } from '../types.js';
import { imagePair } from './images.js';

/** Something fetched when asked for: the answer, or why there is none. */
export interface Answer<T> {
    read: T | null;
    trouble: string;
}

/** The changes the reader opened, by path. */
export type Diffs = Map<string, Answer<ChangeDiff>>;

/**
 * A checkout in the middle of a rebase has a few hundred uncommitted files. The
 * first few say what kind of change it is; the rest is one press away.
 */
const FILES_SHOWN = 25;

const KINDS: Record<Change['status'], NonNullable<CodeDiffFile['kind']>> = {
    modified: 'update',
    added: 'add',
    untracked: 'add',
    deleted: 'delete',
    renamed: 'rename',
};

const LINES: Record<DiffLine['kind'], CodeDiffLine['type']> = { add: 'add', del: 'del', context: 'ctx' };

interface FileList {
    files: Change[];
    diffs: Diffs;
    /** Asked for the change in one of them; the page draws it when it is here. */
    ask: (path: string) => void;
    /** Whether the reader asked for the ones behind the first few, and the press that asks. */
    all: boolean;
    showAll: () => void;
}

export function fileList(list: FileList): TemplateResult {
    const files = byPath(list.files);
    const rest = files.length - FILES_SHOWN;
    const shown = list.all || rest <= 0 ? files : files.slice(0, FILES_SHOWN);

    return html`<bk-code-diff
            collapsed
            .files=${shown.map((change) => file(change, list.diffs.get(change.path)))}
            @loadfile=${(event: CustomEvent<CodeDiffLoadDetail>) => list.ask(event.detail.file.path)}
            >${shown.map((change, at) => {
                const image = list.diffs.get(change.path)?.read?.image ?? null;

                return image === null ? nothing : imagePair(`file-${at}`, change.path, image);
            })}</bk-code-diff
        >
        ${
            list.all || rest <= 0
                ? nothing
                : html`<bk-cluster
                      ><bk-button variant="ghost" @click=${list.showAll}
                          >${t('detail.showAllFiles', { count: rest })}</bk-button
                      ></bk-cluster
                  >`
        }`;
}

function file(change: Change, answer: Answer<ChangeDiff> | undefined): CodeDiffFile {
    const drawn: CodeDiffFile = { path: change.path, kind: KINDS[change.status] };
    if (answer === undefined) {
        return drawn;
    }
    if (answer.trouble !== '') {
        return { ...drawn, error: `${t('detail.changeFailed')} ${answer.trouble}` };
    }
    // An image is shown as itself: a diff of one says only that it changed.
    if (answer.read?.image !== null) {
        return drawn;
    }

    return {
        ...drawn,
        lines: answer.read.lines.map((line) => ({ type: LINES[line.kind], text: line.text })),
        ...(answer.read.truncated ? { note: t('detail.changeTruncated') } : {}),
    };
}
