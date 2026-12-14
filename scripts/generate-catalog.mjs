// Generate gallery catalogues from metadata stored beside lessons and families.
import {existsSync, readdirSync, readFileSync, realpathSync, statSync, writeFileSync} from 'node:fs';
import {dirname, extname, isAbsolute, join, relative, resolve, sep} from 'node:path';
import {fileURLToPath} from 'node:url';

const pkg = fileURLToPath(new URL('../src/gramlot_examples/', import.meta.url));
const targets = [
    {catalog:'catalog.json', pages:'pages'},
    {catalog:'examples_gallery/catalog.json', pages:'pages', tools:true},
    {catalog:'tutorial_gallery/catalog.json', pages:'tutorial_gallery/pages'},
    {catalog:'chart_gallery/catalog.json', pages:'chart_gallery/pages'},
    {catalog:'documentation_gallery/catalog.json', pages:'documentation_gallery/pages'},
    {catalog:'advanced_gallery/catalog.json', pages:'advanced_gallery/pages'},
    ...['catalog.json', 'asqueel-catalog.json', 'invoice-relations-catalog.json', 'cached-trial-catalog.json', 'selection-trial-catalog.json', 'chart-reports-catalog.json']
        .map(catalog => ({catalog:`base/${catalog}`, pages:'base/pages'})),
    ...['kajenn_db', 'terminal'].map(name => ({catalog:`trials/${name}/catalog.json`, pages:`trials/${name}/pages`})),
];
const environments = new Map([
    ['base/chart-reports-catalog.json','chart-reports'], ['base/catalog.json','base'], ['base/asqueel-catalog.json','base-asqueel'],
    ['base/invoice-relations-catalog.json','asqueel-relations'], ['base/cached-trial-catalog.json','asqueel-only'], ['base/selection-trial-catalog.json','selection-trial'],
    ['trials/kajenn_db/catalog.json','kajenn-db'], ['trials/terminal/catalog.json','terminal'],
]);
// Common catalogues of separate galleries: they replace the package catalogue (galleryCatalogs).
const commons = new Set(['examples_gallery/catalog.json', 'tutorial_gallery/catalog.json', 'chart_gallery/catalog.json', 'documentation_gallery/catalog.json', 'advanced_gallery/catalog.json']);
const read = p => JSON.parse(readFileSync(p, 'utf8'));
const groups = new Set(read(resolve(pkg, 'groups.json')).map(group => group.key));
function walk(dir) {
    return readdirSync(dir, {withFileTypes:true}).flatMap(entry => {
        const p = join(dir, entry.name);
        return entry.isDirectory() ? walk(p) : entry.isFile() && entry.name.endsWith('.json') && entry.name !== '_family.json' && entry.name !== '00-index.json' ? [p] : [];
    });
}
function validate(item, p, sourceRoot) {
    if (typeof item.key !== 'string' || !item.key || typeof item.title !== 'string' || !item.title ||
        typeof item.description !== 'string' || !item.description || !Array.isArray(item.tags) ||
        item.tags.some(tag => typeof tag !== 'string' || !tag.trim()) || !Number.isInteger(item.order) || item.order < 0 ||
        (Object.hasOwn(item, 'requires') && (!Array.isArray(item.requires) || item.requires.some(need => typeof need !== 'string' || !need.trim()))) ||
        Object.hasOwn(item, 'explanation') || Object.hasOwn(item, 'folder')) throw new Error(`Invalid lesson metadata: ${p}`);
    if (Object.hasOwn(item, 'sourceFiles')) {
        if (!Array.isArray(item.sourceFiles) || !item.sourceFiles.length || item.sourceFiles.some(name => typeof name !== 'string') ||
            new Set(item.sourceFiles).size !== item.sourceFiles.length) throw new Error(`Invalid sourceFiles: ${p}`);
        const root = realpathSync(sourceRoot);
        for (const name of item.sourceFiles) {
            if (!name || name.includes('\\') || isAbsolute(name) || name.split('/').includes('..')) throw new Error(`Invalid sourceFiles path: ${p}`);
            const file = realpathSync(join(root, name));
            const rel = relative(root, file);
            if (!rel || rel.startsWith(`..${sep}`) || isAbsolute(rel) || !statSync(file).isFile() || !['.py', '.js', '.rs'].includes(extname(file))) {
                throw new Error(`Invalid sourceFiles path: ${p}`);
            }
        }
    }
    const stem = p.slice(0, -5);
    for (const ext of ['.py','.md']) if (!existsSync(stem + ext)) throw new Error(`Missing ${ext} for ${p}`);
}
function unique(values, message) { if(new Set(values).size !== values.length) throw new Error(message); }
for (const {catalog,pages,tools=false} of targets) {
    const root=resolve(pkg,pages), name=catalog.split('/').at(-1), families=[];
    for (const entry of readdirSync(root,{withFileTypes:true})) {
        if(!entry.isDirectory()) continue;
        const folder=join(root,entry.name), config=join(folder,'_family.json');
        if(!existsSync(config)) continue;
        const family=read(config); if(family.catalog !== name) continue;
        if(typeof family.key!=='string' || !family.key || typeof family.title!=='string' || !family.title || !Number.isInteger(family.order) ||
            (Object.hasOwn(family,'group') && !groups.has(family.group)) ||
            (Object.hasOwn(family,'public') && family.public !== false)) throw new Error(`Invalid family metadata: ${config}`);
        const examples=walk(folder).map(p=>{
            const item=read(p);validate(item,p,dirname(root));
            const {order,catalogued,navigation,...metadata}=item;
            return {order, catalogued:catalogued !== false, metadata:{...metadata,folder:relative(folder,p.slice(0,-5)).split(sep).join('/')}};
        });
        // Full-page tools retain their original routes and have a separate index.
        const catalogued = examples.filter(e => e.catalogued &&
            (pages !== 'pages' || (e.metadata.presentation === 'tool') === tools));
        if (tools && !catalogued.length) continue;
        if (tools) for (const {metadata} of catalogued) metadata.url = `/gallery/${entry.name}/${metadata.folder}`;
        unique(catalogued.map(e=>e.order),`Duplicate lesson order in ${folder}`);
        catalogued.sort((a,b)=>a.order-b.order);
        families.push({order:family.order, metadata:{key:family.key,title:family.title,
            ...(Object.hasOwn(family,'group') ? {group:family.group} : {}), ...(family.public === false ? {public:false} : {}),
            folder:entry.name,examples:catalogued.map(e=>e.metadata)}});
    }
    if(!families.length) throw new Error(`No families for ${catalog}`);
    unique(families.map(f=>f.order),`Duplicate family order in ${catalog}`);
    families.sort((a,b)=>a.order-b.order);
    unique(families.flatMap(f=>[f.metadata.key,...f.metadata.examples.map(e=>e.key)]),`Duplicate key in ${catalog}`);
    const environment=environments.get(catalog), data={...(environment ? {environment}:{}),...(commons.has(catalog) ? {common:true}:{}),families:families.map(f=>f.metadata)};
    const dest=resolve(pkg,catalog), generated=JSON.stringify(data,null,2)+'\n';
    if(process.argv.includes('--check')) {
        if(!existsSync(dest) || readFileSync(dest,'utf8')!==generated) throw new Error(`Catalogue out of date: ${catalog}`);
    } else writeFileSync(dest,generated);
}
