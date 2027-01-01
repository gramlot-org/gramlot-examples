import {readFileSync} from 'node:fs';
import {Bag} from '@gramlot/gramlot/page';
import {lessonUrl} from './lesson-url.js';

const read = path => JSON.parse(readFileSync(new URL('../' + path, import.meta.url), 'utf8'));
export const guide = read('gallery/guide.json');
export function sectionCaption(section) {
    return section.titleContext ? `${section.title}::[en/${section.titleContext}]` : section.title;
}
export const advancedCaption = sectionCaption(guide.find(section => section.mount === 'advanced_gallery'));
export const lessons = new Map();
for (const mount of ['gallery', 'tutorial_gallery', 'chart_gallery', 'advanced_gallery', 'asqueel_gallery']) {
    const folder = mount === 'gallery' ? '' : mount + '/';
    for (const family of read(folder + 'catalog.json').families) {
        for (const {key, title, folder: stem, tags = []} of family.examples) {
            lessons.set(key, {key, title, tags, path: [mount, family.folder, stem].join('/')});
        }
    }
}
for (const path of read('gallery/introductions.json')) {
    const {key, title} = read('pages/' + path + '.json');
    lessons.set(key, {key, title, path: 'gallery/' + path});
}

export function navigation(mount, unavailable = new Set(), byUrl) {
    const section = guide.find(x => x.mount === mount);
    const tree = new Bag();
    tree.setItem('overview', null, {title:'Overview', url:'#'+mount, intro:section.intro, heading:section.title});
    for (const group of section.groups) {
        const branch = new Bag();
        branch.setItem('overview', null, {title:'Overview', url:'#'+mount+'-'+group.key,
            intro:group.intro, heading:group.title});
        for (const page of group.pages) {
            const variants = page.variants.map(k => lessons.get(k)).filter(v => !unavailable.has(v.path))
                .map(({key, title, path, tags = []}) => ({key, title, tags, url:lessonUrl('/' + path)}));
            for (const variant of variants) byUrl?.set(variant.url, page.title);
            if (variants.length) branch.setItem(variants[0].key, null, {
                title:page.title, url:variants[0].url, variants:JSON.stringify(variants),
                tags:variants.flatMap(v => lessons.get(v.key).tags ?? []).join(" "),
                hint:page.hint ?? '', server:page.server ?? false,
            });
        }
        if (branch.getNodes().length > 1) tree.setItem(group.key, branch, {title:group.title});
    }
    return tree.getNodes().length > 1 ? tree : new Bag();
}
