import assert from 'node:assert/strict';
import {createHash} from 'node:crypto';
import {readFileSync} from 'node:fs';
import {join} from 'node:path';
import {guide, lessons} from '../src/gramlot_examples/gallery/guide.js';

// The source-less nested customer iframe has a profile but no lesson tabs.
const pages = guide.flatMap(section => section.groups.flatMap(group => group.pages));
const urls = new Set(pages.filter(page => !page.runtimes || page.runtimes.includes('rs'))
    .flatMap(page => page.variants.map(key => '/' + lessons.get(key).path)));
assert.equal(urls.size, 184);
const root = 'src/gramlot_examples';
const manifest = JSON.parse(readFileSync(join(root, 'resources/localization/markdown.json')));
const rows = JSON.parse(readFileSync(join(process.argv[2], 'translations.json')));
assert.equal(rows.it['Advanced::[en/gallery-section]'], 'Avanzati');
assert.equal(rows.it['Advanced::[en]'], 'Avanzate');
const profiles = JSON.parse(readFileSync(join(process.argv[2], 'lesson-profiles.json')));
let checked = 0;
const hash = data => createHash('sha256').update(data).digest('hex');
for (const [file, info] of Object.entries(manifest)) {
    const parts = file.split('/');
    const name = parts.pop();
    const lang = parts.pop();
    parts.pop();
    const source = join(root, ...parts, name);
    const raw = readFileSync(join(root, file));
    assert.equal(hash(raw), info.sha256, file);
    assert.equal(hash(readFileSync(source)), info.original_sha256, source);
    const pages = parts.indexOf('pages');
    if (pages === 0) parts[0] = 'gallery';
    else parts.splice(pages, 1);
    const path = parts.join('/');
    const url = '/' + path + '/' + name.slice(0,-3);
    if (!urls.has(url)) continue;
    assert.ok(Object.hasOwn(profiles, url), url);
    const matches = Object.keys(rows[lang]).filter(k => k.endsWith('::[en' + url + ']'));
    assert.equal(matches.length, 1, file);
    assert.equal(rows[lang][matches[0]], raw.toString().trim(), file);
    checked++;
}
assert.equal(Object.keys(manifest).length, 2240);
assert.equal(checked, 184 * 8);
console.log('Rust registered Markdown variants', checked, 'out of', Object.keys(manifest).length);
