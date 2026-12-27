/** Translations and localized lesson resources of the Gallery, for Node. The Python counterpart is localized.py. */
import {Catalog, selectResource} from '@genrojs/localization';
import {realpathSync, statSync, readFileSync} from 'node:fs';
import {join, sep} from 'node:path';
import {fileURLToPath} from 'node:url';

// The packages that own the catalogues the Gallery reads. The catalogues stay separate.
const PACKAGES = ['@gramlot/gramlot-examples', '@gramlot/gramlot'];

// A qualified literal: `text::[source]` or `text::[source/context]`.
const MARKED = /^([\s\S]*)::\[([a-zA-Z]+(?:-[a-zA-Z0-9]+)*)(?:\/([^[\]\r\n]+))?\]$/;

export const {sourceLanguage} = JSON.parse(readFileSync(
    new URL('../resources/localization/config.json', import.meta.url), 'utf8'));
let messages;

function catalog() {
    if (!messages) {
        const files = PACKAGES.map(name => fileURLToPath(
            import.meta.resolve(`${name}/resources/localization/localization.jsonl`)));
        messages = Catalog.fromJSONL(files.map(path => readFileSync(path, 'utf8')).join('\n'));
    }
    return messages;
}

export function galleryLocalizer(language) {
    const rows = catalog();
    return (marked, params) => {
        const [, text, source, context] = MARKED.exec(marked);
        if (params !== undefined) return rows.render(source, text, [language], params, context);
        return rows.lookup(source, text, language, context);
    };
}

/** Resolve the same identities for native pages without sending the inventory to the client. */
export function galleryTranslations(languages) {
    const rows = catalog();
    const tables = Object.fromEntries(languages.map(code => [code, {}]));
    for (const [source, context, text] of rows.identities()) {
        const marked = text + '::[' + source + (context ? '/' + context : '') + ']';
        for (const language of languages) {
            const value = rows.lookup(source, text, language, context);
            if (value !== null) tables[language][marked] = value;
        }
    }
    return tables;
}

// Private native tables retain the source categories for a fresh fallback lookup.
export function galleryQuantityForms(languages) {
    const rows = catalog();
    const forms = {};
    for (const [source, context, text] of rows.identities()) {
        if (!text.includes('{#}')) continue;
        const marked = text + '::[' + source + (context ? '/' + context : '') + ']';
        const variants = {};
        for (const language of new Set([...languages, source])) {
            for (const category of ['zero','one','two','few','many','other']) {
                const column = language + '_' + category;
                const value = rows.lookup(source, text, column, context);
                if (value !== null) variants[column] = value;
            }
        }
        forms[marked] = variants;
    }
    return forms;
}

export function markdownPath(root, path, language) {
    const base = realpathSync(root);
    return selectResource(path, language, sourceLanguage, candidate => {
        const file = join(base, candidate);
        return statSync(file, {throwIfNoEntry:false})?.isFile() && realpathSync(file).startsWith(base + sep);
    })[0];
}
