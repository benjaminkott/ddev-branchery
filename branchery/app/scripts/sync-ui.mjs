/**
 * Copies the stylesheets and fonts of @bk2k/ui to public/ui. That way the
 * interface needs no network and the add-on stays installable without having
 * to run npm.
 *
 * The elements are not among them: they are bundled into app.js, which takes
 * the ones frontend/ui.ts names and leaves the rest of the library behind.
 */
import { cp, mkdir, rm } from 'node:fs/promises';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const here = dirname(fileURLToPath(import.meta.url));
const source = resolve(here, '../node_modules/@bk2k/ui');
const target = resolve(here, '../public/ui');

await rm(target, { recursive: true, force: true });
await mkdir(target, { recursive: true });

// Linked rather than bundled: the tokens hide every element until it is
// defined, which only helps where the stylesheet arrives before the script.
for (const file of ['dist/tokens.css', 'dist/fonts.css', 'LICENSE', 'THIRD-PARTY-LICENSES.txt']) {
    await cp(resolve(source, file), resolve(target, file.replace('dist/', '')));
}
await cp(resolve(source, 'dist/fonts'), resolve(target, 'fonts'), { recursive: true });

console.log(`@bk2k/ui synced to ${target}`);
