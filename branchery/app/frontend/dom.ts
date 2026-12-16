/**
 * Small helpers for markup and formatting -- and the two rules about a name the
 * container states first and this has to state the same way: what git takes as
 * a branch, and what that becomes as a hostname.
 */

export function query<T extends Element = HTMLElement>(selector: string, root: ParentNode = document): T {
    const node = root.querySelector<T>(selector);
    if (!node) {
        throw new Error(`Element not found: ${selector}`);
    }
    return node;
}

export function maybe<T extends Element = HTMLElement>(selector: string, root: ParentNode = document): T | null {
    return root.querySelector<T>(selector);
}

/**
 * As the container spells the same rule. Asked in two places that would
 * otherwise disagree quietly: the field the name is typed into, and the address
 * a branch is read at.
 */
export function isBranchName(value: string): boolean {
    return BRANCH_PATTERN.test(value);
}

const BRANCH_PATTERN = /^[A-Za-z0-9][A-Za-z0-9._/-]{0,99}$/;

/**
 * Same rule as Project::slug(): hostnames only take [a-z0-9-]. The same rule
 * and not merely the same idea -- the page offers a name and the container makes
 * the directory, the address and the database under it, and a reader who is
 * shown one name and given another has no way of telling where that happened.
 *
 * Which is why the letters are lowered one range at a time rather than by
 * toLowerCase(): PHP lowers bytes, so "İ" reaches strtolower() as two it does
 * not know and comes out a separator, where toLowerCase() would make it an "i".
 */
export function slug(value: string): string {
    return value
        .replace(/[A-Z]/g, (letter) => letter.toLowerCase())
        .replace(/[^a-z0-9]+/g, '-')
        .replace(/^-+|-+$/g, '');
}

/**
 * Segment by segment and as numbers: read as text, "8.10" comes before "8.9",
 * and the list of runtimes a worktree may be set to is where that is decided.
 * A segment the other does not have counts as zero, so "8.4" and "8.4.0" are
 * the same version.
 */
export function compareVersions(a: string, b: string): number {
    const left = a.split('.').map(Number);
    const right = b.split('.').map(Number);
    for (let index = 0; index < Math.max(left.length, right.length); index += 1) {
        const diff = (left[index] ?? 0) - (right[index] ?? 0);
        if (diff !== 0) {
            return diff;
        }
    }

    return 0;
}

/**
 * "TYPO3GmbH/blog" -- what the forge calls it and what a developer says out
 * loud. The address itself is still what the link carries. Anything that is not
 * an address is handed back as it stands.
 */
export function repositoryName(url: string): string {
    try {
        return new URL(url).pathname.replace(/^\/+|\/+$/g, '') || url;
    } catch {
        return url;
    }
}

/**
 * `https://` says nothing about which worktree this is, and a column of
 * addresses all beginning with the same eight characters is read from the ninth.
 */
export function host(url: string): string {
    return url.replace(/^https?:\/\//, '').replace(/\/$/, '');
}

/** A length of time as a log reads it: "8s", "3m 20s". */
export function formatSpan(seconds: number): string {
    if (seconds < 60) {
        return `${seconds}s`;
    }
    const rest = seconds % 60;

    return rest === 0 ? `${Math.floor(seconds / 60)}m` : `${Math.floor(seconds / 60)}m ${rest}s`;
}

/**
 * A list of operations is read for which one is which -- the build from ten
 * minutes ago or the one from last week -- and that is answered by distance,
 * not by a date. The unit is the largest one that still says something.
 */
export function formatWhen(epochSeconds: number, language: string): string {
    const ago = Math.max(0, Math.round(Date.now() / 1000) - epochSeconds);
    const [amount, unit]: [number, Intl.RelativeTimeFormatUnit] =
        ago < 60
            ? [ago, 'second']
            : ago < 3600
              ? [Math.round(ago / 60), 'minute']
              : ago < 86400
                ? [Math.round(ago / 3600), 'hour']
                : [Math.round(ago / 86400), 'day'];

    try {
        return new Intl.RelativeTimeFormat(language, { numeric: 'auto' }).format(-amount, unit);
    } catch {
        return `${amount} ${unit}`;
    }
}

export function formatDuration(seconds: number): string {
    const total = Math.max(0, Math.round(seconds));
    return `${Math.floor(total / 60)}:${String(total % 60).padStart(2, '0')}`;
}

/** A byte count in the reader's language, at the scale at which it is useful. */
export function formatBytes(bytes: number, language: string): string {
    const units = ['B', 'KB', 'MB', 'GB', 'TB'];
    let value = Math.max(0, bytes);
    let unit = 0;
    while (value >= 1024 && unit < units.length - 1) {
        value /= 1024;
        unit++;
    }

    return `${new Intl.NumberFormat(language, { maximumFractionDigits: value < 10 ? 1 : 0 }).format(value)} ${units[unit]}`;
}
