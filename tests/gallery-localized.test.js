/** The Gallery localizer reads the distributed catalogues of the examples and of core. */
import {Catalog} from '@genrojs/localization';
import assert from 'node:assert/strict';
import {mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync} from 'node:fs';
import {tmpdir} from 'node:os';
import {join} from 'node:path';
import test from 'node:test';
import {fileURLToPath} from 'node:url';
import {Bag, GramlotBuilder} from '@gramlot/gramlot';
import {galleryLocalizer, galleryTranslations, galleryQuantityForms, markdownPath} from '../src/gramlot_examples/gallery/localized.js';

const rows = name => readFileSync(fileURLToPath(import.meta.resolve(
    `${name}/resources/localization/localization.jsonl`)), 'utf8')
    .split('\n').filter(line => line.trim()).map(line => JSON.parse(line));
const marked = row => `${row.key}::[${row.dict}${row.context ? '/' + row.context : ''}]`;

for (const name of ['@gramlot/gramlot-examples', '@gramlot/gramlot']) {
    test(`Translated rows of ${name} reach the localizer and wireSource`, () => {
        const translated = rows(name);
        assert.ok(translated.length);
        for (const language of ['it', 'es', 'fr', 'de', 'ar', 'zh', 'pt', 'pl']) {
            const translate = galleryLocalizer(language);
            for (const row of translated) {
                if (row.key.includes('{#}')) {
                    const rules = new Intl.PluralRules(language);
                    const numbers = new Intl.NumberFormat(language, {useGrouping:'always'});
                    for (const count of [0,1,2,3,5,11,22,101,1234,1000000]) {
                        const form = row[language + '_' + rules.select(count)];
                        assert.ok(form);
                        assert.equal(translate(marked(row), {count}), form.replaceAll('{#}', numbers.format(count)));
                    }
                } else {
                    assert.ok(row[language]);
                    assert.equal(translate(marked(row)), row[language]);
                }
            }
        }
        const localizer = galleryLocalizer('it');
        const row = translated.find(item => item.it);
        const builder = new GramlotBuilder();
        builder.root.p(marked(row));
        builder.root.p('Not in any catalogue::[en]');
        const [, wire] = Bag.fromTytxl(builder.wireSource(localizer).toTytxl());
        assert.deepEqual(wire.nodes.map(node => node.value), [row.it, 'Not in any catalogue']);
    });
}

test('source language and context belong to the identity', () => {
    const row = rows('@gramlot/gramlot-examples').find(item => Object.hasOwn(item, 'it'));
    const localizer = galleryLocalizer('it');
    assert.equal(localizer(marked({...row, dict: 'xx'})), null);
    assert.equal(localizer(marked({...row, context: 'unknown-context'})), null);
});

test('markdownPath selects an existing translation', t => {
    const root = mkdtempSync(join(tmpdir(), 'gallery-localized-'));
    t.after(() => rmSync(root, {recursive: true}));
    mkdirSync(join(root, 'family/lesson_md_localized/it'), {recursive: true});
    writeFileSync(join(root, 'family/lesson_md_localized/it/lesson.md'), 'Lezione');
    assert.equal(markdownPath(root, 'family/lesson.md', 'it'), 'family/lesson_md_localized/it/lesson.md');
    assert.equal(markdownPath(root, 'family/lesson.md', 'fr'), 'family/lesson.md');
});

test('native tables agree with direct lookup for both packages', () => {
    const languages = ['it', 'es', 'fr', 'de', 'ar', 'zh', 'pt', 'pl'];
    const tables = galleryTranslations(languages);
    const keys = new Set(['@gramlot/gramlot-examples', '@gramlot/gramlot']
        .flatMap(name => rows(name).map(marked)));
    for (const language of languages) {
        const lookup = galleryLocalizer(language);
        // Native tables represent simple labels only. Quantity forms require a count.
        const expected = {};
        for (const key of keys) {
            if (key.includes('{#}')) assert.equal(lookup(key), null);
            else {
                assert.ok(lookup(key));
                expected[key] = lookup(key);
            }
        }
        assert.deepEqual(tables[language], expected);
    }
});

test('native quantity tables contain all requested forms and the source, without private parameters', () => {
    const tables = galleryQuantityForms(['pl']);
    const expected = {};
    for (const row of rows('@gramlot/gramlot')) {
        if (!row.key.includes('{#}')) continue;
        expected[marked(row)] = Object.fromEntries(Object.entries(row)
            .filter(([column]) => column.startsWith('pl_') || column.startsWith(row.dict + '_')));
    }
    assert.ok(Object.keys(expected).length > 0);
    assert.deepEqual(tables, expected);
});

test('all reviewed lesson translations resolve through the published resource selector', () => {
    const root = fileURLToPath(new URL('../src/gramlot_examples/', import.meta.url));
    const manifest = JSON.parse(readFileSync(join(root, 'resources/localization/markdown.json'), 'utf8'));
    assert.ok(Object.keys(manifest).length);
    for (const relative of Object.keys(manifest)) {
        const parts = relative.split('/');
        const [folder, language, name] = parts.splice(-3);
        assert.equal(folder, name.slice(0, -3) + '_md_localized');
        assert.equal(markdownPath(root, [...parts, name].join('/'), language), relative);
    }
});

test('Advanced section and grid options keep distinct contexts in either order', () => {
    const examples = rows('@gramlot/gramlot-examples');
    const core = rows('@gramlot/gramlot');
    assert.ok(!examples.some(row => row.key === 'Advanced' && !row.context));
    for (const order of [[examples, core], [core, examples]]) {
        const messages = Catalog.fromJSONL(order.flat().map(row => JSON.stringify(row)).join('\n'));
        assert.equal(messages.lookup('en', 'Advanced', 'it', 'gallery-section'), 'Avanzati');
        assert.equal(messages.lookup('en', 'Advanced', 'it'), 'Avanzate');
    }
    const {it} = galleryTranslations(['it']);
    assert.equal(it['Advanced::[en/gallery-section]'], 'Avanzati');
    assert.equal(it['Advanced::[en]'], 'Avanzate');
});

test('Serverless chart links use the same section caption without loading Node builtins', async () => {
    const {build} = await import('esbuild');
    const {advancedCaption} = await import('../src/gramlot_examples/gallery/guide.js');
    const {GALLERIES} = await import('../src/gramlot_examples/gallery/workspace.js');
    assert.equal(GALLERIES.advanced_gallery.title, advancedCaption);
    await build({
        entryPoints: ['src/gramlot_examples/gallery/workspace.js'],
        bundle: true, platform: 'browser', write: false, logLevel: 'silent',
        external: ['@gramlot/gramlot/page'],
    });
});
