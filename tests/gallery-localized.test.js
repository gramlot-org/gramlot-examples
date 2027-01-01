/** The Gallery localizer reads the distributed catalogues of the examples and of core. */
import assert from 'node:assert/strict';
import {mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync} from 'node:fs';
import {tmpdir} from 'node:os';
import {join} from 'node:path';
import test from 'node:test';
import {fileURLToPath} from 'node:url';
import {Bag, GramlotBuilder} from '@gramlot/gramlot';
import {GramlotFileServer} from '@gramlot/gramlot/server';
import {collections} from '../src/gramlot_examples/gallery/collections.js';
import {Page as SliderPage} from '../src/gramlot_examples/pages/01-inputs/05-numbers_and_sliders/01-horizontal_slider.js';
import {Page as CompletePage} from '../src/gramlot_examples/pages/02-binding/04-complete_page.js';
import {Page as DiagnosisPage} from '../src/gramlot_examples/chart_gallery/pages/86-chart-types/diagnosis.js';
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

/** The attributes of every node that the page sends in `language`. */
function localizedNodes(Page, language) {
    class LocalizedBuilder extends GramlotBuilder { _sourceLanguage = 'en'; }
    const grammars = new GramlotFileServer('.', {collections}).pageCollections(Page).map(item => item.grammar);
    const page = new Page();
    const builder = new LocalizedBuilder(null, {page, collections: grammars});
    page.main(builder.root);
    const [, wire] = Bag.fromTytxl(builder.wireSource(galleryLocalizer(language)).toTytxl());
    const found = [];
    const visit = bag => { for (const node of bag.nodes) {
        found.push({...node.attr, text: node.value instanceof Bag ? null : node.value});
        if (node.value instanceof Bag) visit(node.value);
    } };
    visit(wire);
    return found;
}
const LANGUAGES = ['it', 'es', 'fr', 'de', 'ar', 'zh', 'pt', 'pl'];

test('chart-types-11: the choice captions have the financial meaning and the codes stay in the formula', () => {
    for (const language of LANGUAGES) {
        const localizer = galleryLocalizer(language);
        const nodes = localizedNodes(DiagnosisPage, language);
        const texts = ['Close::[en/finance]', 'Open and close::[en]', 'Volume::[en/finance]', 'None::[en]'].map(text => localizer(text));
        assert.ok(texts.every(text => text && !/[|:]/.test(text)));
        assert.notEqual(texts[0], localizer('Close::[en]'), `${language}: the price, not the command`);
        const [closeValues, measuresValues] = ['.closeValues', '.measuresValues'].map(path => nodes.find(item => item.result_path === path));
        assert.deepEqual([closeValues.close, closeValues.volume, closeValues.none], [texts[0], texts[2], texts[3]]);
        assert.deepEqual([measuresValues.both, measuresValues.volume, measuresValues.none], texts.slice(1));
        assert.match(measuresValues.formula, /^'open,close:'/);
    }
    assert.equal(galleryLocalizer('it')('Close::[en/finance]'), 'Chiusura');
    assert.equal(galleryLocalizer('ar')('Volume::[en/finance]'), 'حجم التداول');
});

test('w08: the captions of the return curve are translated', () => {
    for (const language of LANGUAGES) {
        const localizer = galleryLocalizer(language);
        const {linear, easeIn, easeOut, easeInOut} = localizedNodes(SliderPage, language).find(item => item.result_path === '.curves');
        const captions = [linear, easeIn, easeOut, easeInOut];
        assert.deepEqual(captions, ['Linear', 'Ease in', 'Ease out', 'Ease in and out'].map(text => localizer(text + '::[en]')));
        assert.ok(captions.every(text => text && !/[,:]/.test(text)));
    }
});

test('b11: the labels of the controls are translated', () => {
    const ids = {'title-field': 'Event title', 'show-mira': 'Sessions of Mira', 'show-theo': 'Sessions of Theo',
        'stop-entrance': 'Entrance', 'stop-studio': 'Studio', 'stop-hall': 'Hall', 'faq-open': 'Open all answers'};
    for (const language of LANGUAGES) {
        const localizer = galleryLocalizer(language);
        const nodes = localizedNodes(CompletePage, language);
        for (const [id, text] of Object.entries(ids)) {
            const expected = localizer(text + '::[en]');
            assert.ok(expected, `${language}: ${text}`);
            assert.ok(nodes.some(item => (item.id === id && item.label === expected) || item.lbl === expected), `${language}: ${id}`);
        }
        for (const text of ['Entrance', 'Studio', 'Hall'])
            assert.ok(nodes.some(item => item.text === localizer(text + '::[en]')), `${language}: the map names ${text}`);
    }
});
