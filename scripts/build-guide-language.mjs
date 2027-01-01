import {readFileSync, writeFileSync} from 'node:fs';
import {guide, lessons, sectionCaption} from '../src/gramlot_examples/gallery/guide.js';
import {galleryLocalizer} from '../src/gramlot_examples/gallery/localized.js';

// The browser builds the overview and the tree from Data, outside Source localization.
const labels = new Set(JSON.parse(readFileSync(new URL('./guide-labels.json', import.meta.url), 'utf8')));
for (const section of guide) {
    for (const group of [section, ...section.groups]) {
        labels.add(group.title).add(group.intro);
        for (const page of group.pages ?? []) {
            labels.add(page.title);
            if (page.hint) labels.add(page.hint);
            for (const key of page.variants) labels.add(lessons.get(key).title);
        }
    }
}
const languages = JSON.parse(readFileSync(new URL('./languages.json', import.meta.resolve('@gramlot/gramlot')), 'utf8'));
const sectionKeys = new Map(guide.filter(s => s.titleContext).map(s => [s.title, sectionCaption(s)]));
const translations = {};
for (const code of Object.keys(languages)) {
    const translate = galleryLocalizer(code);
    translations[code] = Object.fromEntries([...labels].map(text => [text, translate(sectionKeys.get(text) ?? text+'::[en]')])
        .filter(([text, value]) => value !== null && value !== text));
}
const editorial = readFileSync(new URL('../src/gramlot_examples/gallery/editorial.js', import.meta.url), 'utf8');
const indexSource = readFileSync(new URL('./live-index.js', import.meta.url), 'utf8');
function writeLabels(file, rows) {
    const script = `${editorial}\n${indexSource}
const labels = ${JSON.stringify(rows)};
gramlot.addProxy('galleryLabels', {
    watchIndex,
    text(key) {
        const row = labels[gramlot.data.getItem('_gramlot.language')];
        return row && Object.hasOwn(row, key) ? row[key] : key;
    }
});
`;
    writeFileSync(new URL('../src/gramlot_examples/'+file+'.js', import.meta.url), script);
}

writeLabels('gallery/guide_labels', translations);
const sections = new Set(guide.map(section => section.title));
writeLabels('start/guide_labels_aux', Object.fromEntries(Object.entries(translations).map(([code, rows]) =>
    [code, Object.fromEntries(Object.entries(rows).filter(([text]) => sections.has(text)))])));
