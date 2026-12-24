/** The Gallery localizer reads the distributed catalogues of the examples and of core. */
import assert from 'node:assert/strict';
import {mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync} from 'node:fs';
import {tmpdir} from 'node:os';
import {join} from 'node:path';
import test from 'node:test';
import {fileURLToPath} from 'node:url';
import {Bag, GramlotBuilder} from '@gramlot/gramlot';
import {galleryLocalizer, markdownPath} from '../src/gramlot_examples/gallery/localized.js';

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
                assert.ok(row[language]);
                assert.equal(translate(marked(row)), row[language]);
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
    mkdirSync(join(root, 'family/_localized/it'), {recursive: true});
    writeFileSync(join(root, 'family/_localized/it/lesson.md'), 'Lezione');
    assert.equal(markdownPath(root, 'family/lesson.md', 'it'), 'family/_localized/it/lesson.md');
    assert.equal(markdownPath(root, 'family/lesson.md', 'fr'), 'family/lesson.md');
});
