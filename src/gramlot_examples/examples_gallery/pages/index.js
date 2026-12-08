import {readFileSync} from 'node:fs';
import {Bag} from '@gramlot/gramlot';
import {GalleryIndexPage} from '@gramlot/gramlot-examples/gallery';

function navigation() {
    const catalog = JSON.parse(readFileSync(new URL('../catalog.json', import.meta.url), 'utf8'));
    const tree = new Bag();
    for (const family of catalog.families) {
        const branch = new Bag();
        for (const example of family.examples) {
            branch.setItem(example.key, null, {title: example.title, url: example.url});
        }
        tree.setItem(family.key, branch, {title: family.title});
    }
    return tree;
}

export class Page extends GalleryIndexPage {
    static title = 'Examples';
    static indexUrl = null;
    static navigation = navigation();
    static navigationSelection = 'tools.visual_source';
}
