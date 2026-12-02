/** Navigate the real Bag tree in browser qualification, expanding only the requested section. */
import {readFileSync} from 'node:fs';
const catalog = JSON.parse(readFileSync(new URL('../src/gramlot_examples/catalog.json', import.meta.url), 'utf8'));
export async function galleryRow(page, key) {
    const family = catalog.families.find(group => group.key === key || group.examples.some(item => item.key === key));
    if (!family) throw new Error(`Unknown gallery test key: ${key}`);
    const tree = page.locator('#gallery-navigation-tree');
    const branch = tree.locator(`[data-path="${family.key}"]`);
    if (await tree.isVisible() && await branch.getAttribute('aria-expanded') !== 'true') {
        await branch.locator(':scope > .row > button').click();
    }
    const example = family.examples.find(item => item.key === key);
    let path = family.key;
    if (example) {
        for (const directory of example.folder.split('/').slice(0, -1)) {
            path += `.${directory}`;
            const node = tree.locator(`[data-path="${path}"]`);
            if (await node.getAttribute('aria-expanded') !== 'true') {
                await node.locator(':scope > .row > button').click();
            }
        }
        path += `.${key}`;
    }
    return tree.locator(`[data-path="${path}"] > .row`);
}

/** Exercise both a caption match and metadata matches on a previously unopened branch. */
export async function verifySieveSearch(catalogue) {
    const search = catalogue.getByRole('searchbox');
    const tree = catalogue.locator('#gallery-navigation-tree');
    const caption = tree.locator('[data-path="composition.sieve"] > .row > .caption');
    for (const query of ['Crivello', 'Eratostene', 'Prime sieve', 'Sieve of Eratosthenes']) {
        await search.fill(query);
        await caption.filter({hasText:'Sieve of Eratosthenes'}).waitFor();
        // Wait for a confirmed empty result before testing the next term (search is debounced).
        await search.fill('no-such-sieve-example');
        await tree.getByText('No matches', {exact:true}).waitFor();
    }
    await search.fill('');
    await tree.locator('.search-status').waitFor({state:'detached'});
}
