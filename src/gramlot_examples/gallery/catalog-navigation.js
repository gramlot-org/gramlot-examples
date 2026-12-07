/** The navigation tree of a gallery, from its catalogue. The Python counterpart is catalog_navigation.py. */
import {existsSync, readFileSync} from 'node:fs';
import {createRequire} from 'node:module';
import {dirname, extname, join} from 'node:path';
import {fileURLToPath} from 'node:url';
import {Bag} from '@gramlot/gramlot';

const require = createRequire(import.meta.url);

// The name of the introduction of a folder: the file `00-index.js` or `00-index.md`.
export const INDEX = '00-index';
// The title of the entry that opens the introduction of a folder.
export const OVERVIEW = 'Overview';
// The groups of the families, in the order of the navigation.
export const GROUPS = fileURLToPath(new URL('../groups.json', import.meta.url));

/** Read gallery metadata first, then the page class or Markdown heading. */
export function pageTitle(path) {
    const metadata = path.slice(0, -extname(path).length) + '.json';
    if (existsSync(metadata)) {
        const {title} = JSON.parse(readFileSync(metadata, 'utf8'));
        if (title) return title;
    }
    if (extname(path) === '.md') {
        const match = readFileSync(path, 'utf8').match(/^# +(.+?)\s*#*\s*$/m);
        if (!match) throw new Error(`Markdown index requires a level-one heading: ${path}`);
        return match[1];
    }
    return require(path).Page.title;
}

export function directoryIndex(folder) {
    const indexes = [`${INDEX}.js`, `${INDEX}.md`].map(name => join(folder, name)).filter(existsSync);
    if (indexes.length !== 1) throw new Error(`Directory requires exactly one executable or Markdown index: ${folder}`);
    return indexes[0];
}

/** The order of two folder names, as Python compares the two strings: by code point. */
const byName = (first, second) => first < second ? -1 : first > second ? 1 : 0;

/** The order of two lists of folder names, as Python compares two lists of strings. */
function byNames(first, second) {
    for (let index = 0; index < Math.min(first.length, second.length); index++) {
        const order = byName(first[index], second[index]);
        if (order) return order;
    }
    return first.length - second.length;
}

/**
 * Return the navigation Bag of an `IndexPage` from the file `catalog.json` of a gallery.
 *
 * The pages folder of the gallery is the folder `pages` beside the catalogue. Each family of the catalogue
 * is one branch. Each folder of lessons in a family is one branch in the branch of the family. Each lesson is
 * one item with its `title` and its `url`: the path of the lesson below the pages folder.
 *
 * A branch has no `url`: a click on a branch only opens or closes it. The first item of a branch is the
 * entry `Overview`. It has the `url` of the introduction of the folder, the file `00-index.js` or
 * `00-index.md`. The branch of a folder has the title of that introduction.
 *
 * The families follow the order of their groups in `groups.json`; a family with no group comes after them.
 * The families of a group, and the items of a branch, follow the order of the names of their folders.
 *
 * `lessons` is the list of the paths to show; `null` shows all the lessons. A branch with no lesson to
 * show is not in the navigation. A branch with only one lesson is not in the navigation: the lesson takes its
 * place, with no entry `Overview`.
 */
export function catalogNavigation(catalog, lessons = null) {
    const pages = join(dirname(catalog), 'pages');
    const groups = JSON.parse(readFileSync(GROUPS, 'utf8')).map(group => group.key);
    const families = JSON.parse(readFileSync(catalog, 'utf8')).families;
    const navigation = new Bag();
    const groupOf = family => 'group' in family ? groups.indexOf(family.group) : groups.length;
    for (const family of [...families].sort((first, second) =>
        groupOf(first) - groupOf(second) || byName(first.folder, second.folder))) {
        const branch = new Bag();
        for (const example of [...family.examples].sort((first, second) =>
            byNames(first.folder.split('/'), second.folder.split('/')))) {
            const url = `${family.folder}/${example.folder}`;
            if (lessons !== null && !lessons.includes(url)) continue;
            const folders = example.folder.split('/').slice(0, -1);
            let level = branch;
            const path = [family.folder];
            for (const folder of folders) {
                path.push(folder);
                const label = [family.key, ...path.slice(1)].join('_').replace(/[^\p{L}\p{N}_]/gu, '_');
                if (level.getNode(label) === null) {
                    level.setItem(label, new Bag(), {title: pageTitle(directoryIndex(join(pages, ...path))),
                        url: [...path, INDEX].join('/')});
                }
                level = level.getItem(label);
            }
            level.setItem(example.key, null, {title: example.title, url});
        }
        if (branch.length) {
            navigation.setItem(family.key, branch, {title: family.title, url: `${family.folder}/${INDEX}`});
        }
    }
    return withOverview(onlyItem(navigation));
}

/** Return `branch` with each branch of only one item replaced by that item, at each level. */
export function onlyItem(branch) {
    const result = new Bag();
    for (let node of branch.getNodes()) {
        let value = node.getValue();
        if (value instanceof Bag) {
            value = onlyItem(value);
            if (value.length === 1) {
                node = value.getNodes()[0];
                value = node.getValue();
            }
        }
        result.setItem(node.label, value, {...node.attr});
    }
    return result;
}

/**
 * Return `branch` with the entry `Overview` as the first item of each branch, at each level.
 *
 * The entry takes the `url` of its branch: the introduction of the folder. Its label is the label of the
 * branch with the suffix `_overview`.
 */
export function withOverview(branch) {
    const result = new Bag();
    for (const node of branch.getNodes()) {
        let value = node.getValue();
        const attr = {...node.attr};
        if (value instanceof Bag) {
            const items = new Bag();
            items.setItem(`${node.label}_overview`, null, {title: OVERVIEW, url: attr.url});
            delete attr.url;
            for (const item of withOverview(value).getNodes()) items.setItem(item.label, item.getValue(), {...item.attr});
            value = items;
        }
        result.setItem(node.label, value, attr);
    }
    return result;
}
