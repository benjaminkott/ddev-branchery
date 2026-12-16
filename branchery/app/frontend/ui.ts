/**
 * Everything of @bk2k/ui this interface draws with, in one place.
 *
 * The bundle is one file, so it is built with the library's `bk-static`
 * condition and nothing is loaded later: an element, an icon or a language that
 * is not named here is not on the page. The library says so in the console,
 * which the page tests read.
 */

// The texts first: an element already in the page speaks as soon as it is defined.
// German comes with each element, by the `bk-lang-de` condition of the build.
import '@bk2k/ui/i18n/en.js';

import '@bk2k/ui/bk-alert.js';
import '@bk2k/ui/bk-bar.js';
import '@bk2k/ui/bk-brand.js';
import '@bk2k/ui/bk-button-copy.js';
import '@bk2k/ui/bk-button.js';
import '@bk2k/ui/bk-card.js';
import '@bk2k/ui/bk-checkbox-group.js';
import '@bk2k/ui/bk-checkbox.js';
import '@bk2k/ui/bk-chip.js';
import '@bk2k/ui/bk-cluster.js';
import '@bk2k/ui/bk-code-diff.js';
import '@bk2k/ui/bk-code.js';
import '@bk2k/ui/bk-command-palette.js';
import '@bk2k/ui/bk-dialog.js';
import '@bk2k/ui/bk-drawer.js';
import '@bk2k/ui/bk-empty-state.js';
import '@bk2k/ui/bk-facts-item.js';
import '@bk2k/ui/bk-facts.js';
import '@bk2k/ui/bk-float.js';
import '@bk2k/ui/bk-grid.js';
import '@bk2k/ui/bk-icon.js';
import '@bk2k/ui/bk-input-text.js';
import '@bk2k/ui/bk-item-group.js';
import '@bk2k/ui/bk-item.js';
import '@bk2k/ui/bk-lines.js';
import '@bk2k/ui/bk-link.js';
import '@bk2k/ui/bk-listbox.js';
import '@bk2k/ui/bk-menu-divider.js';
import '@bk2k/ui/bk-menu-item.js';
import '@bk2k/ui/bk-menu.js';
import '@bk2k/ui/bk-nav-item.js';
import '@bk2k/ui/bk-nav.js';
import '@bk2k/ui/bk-page-footer.js';
import '@bk2k/ui/bk-page-header.js';
import '@bk2k/ui/bk-progress.js';
import '@bk2k/ui/bk-radio-group.js';
import '@bk2k/ui/bk-radio.js';
import '@bk2k/ui/bk-segmented-item.js';
import '@bk2k/ui/bk-segmented.js';
import '@bk2k/ui/bk-select.js';
import '@bk2k/ui/bk-shell-app.js';
import '@bk2k/ui/bk-skeleton.js';
import '@bk2k/ui/bk-spinner.js';
import '@bk2k/ui/bk-stack.js';
import '@bk2k/ui/bk-surface.js';
import '@bk2k/ui/bk-table.js';
import '@bk2k/ui/bk-tasks-item.js';
import '@bk2k/ui/bk-tasks.js';
import '@bk2k/ui/bk-text.js';
import '@bk2k/ui/bk-time-relative.js';
import '@bk2k/ui/bk-timeline-item.js';
import '@bk2k/ui/bk-timeline.js';
import '@bk2k/ui/bk-visually-hidden.js';

// The icons the markup names; what an element draws itself comes with it.
import '@bk2k/ui/icons/account-tree.js';
import '@bk2k/ui/icons/add.js';
import '@bk2k/ui/icons/arrow-back.js';
import '@bk2k/ui/icons/call-split.js';
import '@bk2k/ui/icons/chevron-down.js';
import '@bk2k/ui/icons/code.js';
import '@bk2k/ui/icons/contrast.js';
import '@bk2k/ui/icons/dark-mode.js';
import '@bk2k/ui/icons/delete.js';
import '@bk2k/ui/icons/external.js';
import '@bk2k/ui/icons/language.js';
import '@bk2k/ui/icons/light-mode.js';
import '@bk2k/ui/icons/more-horiz.js';
import '@bk2k/ui/icons/person-add.js';
import '@bk2k/ui/icons/restart-alt.js';
import '@bk2k/ui/icons/search-off.js';
import '@bk2k/ui/icons/search.js';
import '@bk2k/ui/icons/sync.js';
import '@bk2k/ui/icons/tune.js';
import '@bk2k/ui/icons/undo.js';
import { registerIcons } from '@bk2k/ui/icons.js';
import { brandIcons } from '@bk2k/ui/icons/brands.js';

registerIcons({ github: brandIcons.github });
