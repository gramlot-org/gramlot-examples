// Only build reviewed lesson sources. The shared GalleryPage endpoints are not lesson dependencies.
import {readFileSync, existsSync} from 'node:fs';
import {pathToFileURL} from 'node:url';
import {Bag} from '@gramlot/gramlot/page';
import {GramlotServer} from '@gramlot/gramlot/server';
import {writeGrmlt} from '@gramlot/gramlot/documents';
import {baseOf, dependencies, fingerprint, reviewed} from './serverless.js';

const server = new GramlotServer();

export async function prepareBlock(path) {
    if (!path.includes('_gallery/') && !path.startsWith('gallery/')) path = 'gallery/' + path;
    const revision = reviewed[path];
    if (!revision || fingerprint(path) !== revision) throw Error('Unsupported or changed offline lesson: ' + path);
    const base = baseOf(path);
    const card = JSON.parse(readFileSync(base+'.json'));
    const {Page} = await import(pathToFileURL(base+'.js'));
    const page = new Page();
    const Builder = server.preparedBuilder(Page.sourceBuilder, server.pageCollections(Page));
    const builder = new Builder('main', {page});
    const root = builder.root.div({node_label:'pageRoot'});
    await page.main(root);
    const localFields = card.key === 'fundamentals-bindings' ? ['message','opacity'] : [];
    // Only the two declared pilot fields are relocatable. Preserve all other absolute paths.
    if (localFields.length) {
        const local = new Map(localFields.map(key => ['^' + key, '^.' + key]));
        for (const node of root.staticValue.getNodes()) {
            for (const [key,value] of Object.entries(node.attr)) {
                if (local.has(value)) node.setAttr({[key]:local.get(value)});
            }
            if (local.has(node.staticValue)) node.setValue(local.get(node.staticValue));
        }
    }
    const data = existsSync(base+'_data.tytx') ? Bag.fromTytx(readFileSync(base+'_data.tytx','utf8')) : null;
    return {
        version:1, key:card.key, title:card.title, revision,
        grmlt:writeGrmlt(builder.wireSource(), data),
        locale:Page.locale, timeZone:Page.timeZone,
        dependencies:{
            data:{initial:data ? 'document' : 'inline',scope:localFields.length || card.key==='e01' ? 'relative' : 'page',localFields},
            collections:(Page.gramlots ?? []).map(c=>c.name),
            logic:existsSync(base+'_aux.js') ? ['_aux.js'] : [],
            styles:existsSync(base+'.css') ? ['.css'] : [],
            sharedStyles:(dependencies[card.key] || []).filter(file=>file.endsWith('.css')),
            resources:[],endpoints:[],
        },
    };
}
