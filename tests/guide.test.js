import test from 'node:test';
import assert from 'node:assert/strict';
import {existsSync, readFileSync} from 'node:fs';
import {entries, languages, verifyLessonKeys} from '../scripts/hosted-guide.mjs';
import {guide, lessons, navigation} from '../src/gramlot_examples/gallery/guide.js';

test('each lesson has one location, a working source per language and an Overview per group', () => {
    const keys = new Set();
    assert.deepEqual(guide.map(s => s.groups.flatMap(g => g.pages).length), [82,5,16,11,7,4]);
    for (const section of guide) {
        const tree = navigation(section.mount);
        assert.equal(tree.getNodes()[0].label,'overview');
        for (const group of section.groups) {
            const nodes = tree.getItem(group.key).getNodes();
            assert.equal(nodes[0].label,'overview');
            assert.equal(nodes.length,group.pages.length+1);
            for (const [index,node] of nodes.slice(1).entries()) {
                if (node.label === 'sieve') {
                    assert.match(node.attr.tags, /crivello di Eratostene/);
                    assert.match(node.attr.tags, /prime sieve/);
                }
                for (const {key,url} of JSON.parse(node.attr.variants)) {
                    assert.ok(!keys.has(key),key);
                    keys.add(key);
                    const {path} = lessons.get(key);
                    assert.equal(url, '/'+path+'?wrapper=data,gallery');
                    const base = path.replace(/^([^/]+)\//, (_,mount) => mount==='gallery'?'pages/':mount+'/pages/');
                    for (const ext of group.pages[index].runtimes ?? ['py','js','rs']) {
                        assert.ok(existsSync(new URL('../src/gramlot_examples/'+base+'.'+ext,import.meta.url)),path+'.'+ext);
                    }
                }
            }
        }
    }
    assert.equal(keys.size,184);
    assert.ok(keys.has('w19'));
});

test('unsupported database lessons do not leave empty sections', () => {
    const paths = new Set([...lessons.values()].map(v=>v.path));
    for (const mount of ['database_gallery','asqueel_gallery']) {
        assert.equal(navigation(mount,paths).getNodes().length,0);
    }
});

test('gallery navigation and introductory examples stay in English', () => {
    assert.deepEqual(guide.map(section => section.title),
        ['Base', 'Database', 'Charts', 'Advanced', 'Examples', 'Asqueel']);
    assert.equal(guide[0].groups[0].title, 'HTML and SVG');
    // Catch previously shipped Italian labels and common phrases in new copy.
    // Scope the check to authored text, leaving locale demonstrations alone.
    const italian = /\b(?:apri|scegli|cerca|variante|link diretto|esempi|grafici|avanzate|griglie|alberi|pagina|etichette|campi|nome|anteprima|direzione|riga|colonna|titolo|descrizione|nord|centro|sud|scrivi|restringi|della|delle|sulla|sulle|nello|dalla|per il|con il|confronta|mostra|prova|valori|lezione|gruppo|dati|pulsanti)\b|[àèìòù]/iu;
    const check = (text, path) => assert.doesNotMatch(text, italian, path);
    check(JSON.stringify(guide), 'gallery/guide.json');
    const read = path => readFileSync(new URL('../src/gramlot_examples/'+path, import.meta.url), 'utf8');
    for (const path of ['gallery/gallery_index_page.js', 'gallery/guide.rs', 'start/index.py', 'start/index.js']) {
        check(read(path),path);
    }
    for (const stem of JSON.parse(read('gallery/introductions.json'))) {
        for (const ext of ['json', 'md', 'py', 'js', 'rs']) {
            const path = 'pages/'+stem+'.'+ext;
            check(read(path),path);
        }
    }
});

test('legacy links resolve directly to published lesson files', () => {
    const root = new URL('../src/gramlot_examples/', import.meta.url);
    const aliases = JSON.parse(readFileSync(new URL('lesson-aliases.json', root)));
    assert.equal(aliases['gallery/pages/05-grid/13_editing'], 'gallery/05-grid/13_editing');
    assert.equal(aliases['advanced_gallery/pages/88-db-record/01-customer_record'],
        'asqueel_gallery/88-db-record/01-customer_record');
    for (const [old, target] of Object.entries(aliases)) {
        assert.match(old, /^(?:[a-z_]+\/)?pages\/[\w/-]+$/);
        assert.match(target, /^(gallery|advanced_gallery|asqueel_gallery)\/[\w/-]+$/);
        assert.ok(!Object.hasOwn(aliases, target), old);
        const file = target.replace(/^([^/]+)\//, (_, mount) => mount === 'gallery' ? 'pages/' : mount + '/pages/');
        const card = JSON.parse(readFileSync(new URL(file + '.json', root)));
        assert.ok(card.key && card.title, target);
        for (const ext of ['py', 'js']) assert.ok(existsSync(new URL(file + '.' + ext, root)), target + '.' + ext);
    }
});

test('Examples and Advanced have the expected hosted lessons in every runtime', () => {
    for (const mount of ['examples_gallery', 'advanced_gallery']) {
        const section = guide.find(item => item.mount === mount);
        for (const language of languages) {
            const keys = entries(section, language).flatMap(entry => entry.variants.map(item => item.key));
            verifyLessonKeys(mount, language, keys);
        }
    }
});
