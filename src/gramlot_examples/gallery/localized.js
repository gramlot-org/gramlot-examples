/** Translations and localized lesson resources of the Gallery, for Node. The Python counterpart is localized.py. */
import {existsSync, readFileSync} from 'node:fs';
import {join, posix} from 'node:path';
import {fileURLToPath} from 'node:url';

// The packages that own the catalogues the Gallery reads. The catalogues stay separate.
export const sourceLanguage = 'en';
const PACKAGES = ['@gramlot/gramlot-examples', '@gramlot/gramlot'];

// A qualified literal: `text::[source]` or `text::[source/context]`.
const MARKED = /^([\s\S]*)::\[([a-zA-Z]+(?:-[a-zA-Z0-9]+)*)(?:\/([^[\]\r\n]+))?\]$/;

const catalogs = new Map();

const identity = (source, context, text) => JSON.stringify([source, context, text]);

/** The rows of the catalogue of `name`, by source language, context and source text. */
function catalog(name) {
    if (!catalogs.has(name)) {
        const resource = fileURLToPath(import.meta.resolve(`${name}/resources/localization/localization.jsonl`));
        const rows = new Map();
        for (const line of readFileSync(resource, 'utf8').split('\n')) {
            if (!line.trim()) continue;
            const row = JSON.parse(line);
            const key = identity(row.dict, row.context ?? null, row.key);
            if (!rows.has(key)) rows.set(key, []);
            rows.get(key).push(row);
        }
        catalogs.set(name, rows);
    }
    return catalogs.get(name);
}

/**
 * The localizer of `wireSource` for the target `language`.
 *
 * It returns null when no catalogue translates the literal. Two different translations of the
 * same literal are an error: no package has precedence.
 */
export function galleryLocalizer(language) {
    const loaded = PACKAGES.map(catalog);
    return marked => {
        const [, text, source, context = null] = MARKED.exec(marked);
        const key = identity(source, context, text);
        const translations = new Set(loaded.flatMap(rows => rows.get(key) ?? [])
            .filter(row => Object.hasOwn(row, language)).map(row => row[language]));
        if (translations.size > 1) throw new Error(`Conflicting '${language}' translations of '${marked}'`);
        return translations.values().next().value ?? null;
    };
}

/** Prepare the same resolved literals for the native Gallery host. */
export function galleryTranslations(languages) {
    const literals = new Set(PACKAGES.flatMap(name => [...catalog(name).keys()]).map(key => {
        const [source, context, text] = JSON.parse(key);
        return text + '::[' + source + (context ? '/' + context : '') + ']';
    }));
    return Object.fromEntries(languages.map(code => {
        const translate = galleryLocalizer(code);
        const entries = [...literals].map(key => [key, translate(key)]).filter(([, value]) => value !== null);
        return [code, Object.fromEntries(entries)];
    }));
}

/** The path, relative to `root`, of the `language` text of `path`; `path` when it has none. */
export function markdownPath(root, path, language) {
    if (typeof language !== 'string' || !/^[a-z]{2,3}$/.test(language)) return path;
    const candidate = posix.join(posix.dirname(path), '_localized', language, posix.basename(path));
    return existsSync(join(root, candidate)) ? candidate : path;
}
