/** The shared teaching modules that name client methods end with their exported Logic class (catalogue tests enforce this layout); a module without Logic, or with an empty one, has nothing to show. */
export function logicSource(source) {
    const declarations = [...source.matchAll(/^export class Logic\b/gm)];
    if (declarations.length === 0) {
        const module = source.trim();
        return /^export \{\s*\w+ as Logic\s*\} from ['"][^'"]+['"];?$/.test(module) ? module : null;
    }
    if (declarations.length > 1) throw new Error('Expected one final exported Logic class in the example module');
    const text = source.slice(declarations[0].index).trim();
    return /^export class Logic\s*\{\s*\}$/.test(text) ? null : text;
}

/** The Logic shown once in Code for every language: the whole `_aux.js` companion when the lesson has one,
 * otherwise the exported Logic class of the page module. Null when the lesson has no Logic. */
export function sharedLogic(module, companion = null) {
    if (companion !== null) return logicSource(companion) === null ? null : companion.trim();
    return module ? logicSource(module) : null;
}
