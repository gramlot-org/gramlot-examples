import {logo, sourceIcons} from '../src/gramlot_examples/gallery/source-icons.js';
// The routes are generated from the same ordered guide used by the hosted indexes.
// The Rust host consumes routes.rs, lesson-profiles.json and the static catalogs.
import {mkdirSync, existsSync, readFileSync, writeFileSync, copyFileSync, cpSync} from 'node:fs';
import {basename, join, relative, resolve} from 'node:path';
import {fileURLToPath} from 'node:url';
import {sourceRoot, resolveSourceFiles} from '../src/gramlot_examples/index.js';
import {collections} from '../src/gramlot_examples/gallery/collections.js';
import {offlineLesson, directory} from '../src/gramlot_examples/gallery/serverless.js';
import {galleryTranslations} from '../src/gramlot_examples/gallery/localized.js';
import {guide, lessons, navigation} from '../src/gramlot_examples/gallery/guide.js';

const root = fileURLToPath(new URL('../src/gramlot_examples/', import.meta.url));
const out = resolve(process.argv[2]);
mkdirSync(join(out, 'shell'), {recursive:true});
for (const {name, buildId} of collections) {
    cpSync(join(root, 'gallery/dist', name, 'assets'),
        join(out, 'shell/gramlot/collections', name, buildId.replace(/^sha256:/, ''), 'assets'),
        {recursive:true});
}
const profiles = {};
const routes = [];
const quote = JSON.stringify;
const catalog = structuredClone(guide);
for (const section of catalog) {
    for (const group of section.groups) {
        group.pages = group.pages.filter(page=>!page.runtimes || page.runtimes.includes('rs'));
    }
    section.groups = section.groups.filter(group=>group.pages.length);
}
const version = join(root,'gallery/dist/revision.json');
catalog[0].revision = existsSync(version) ? JSON.parse(readFileSync(version)).label : 'unversioned';
catalog[0].logo = logo;
const languages = JSON.parse(readFileSync(new URL('./languages.json', import.meta.resolve('@gramlot/gramlot')), 'utf8'));
catalog[0].languages = Object.entries(languages);
const translations = galleryTranslations(Object.keys(languages));
// Trial only: use the reviewed manifest without distributing the local library.
const manifest = JSON.parse(readFileSync(join(root, 'resources/localization/markdown.json')));
const resources = new Map();
for (const path of Object.keys(manifest)) {
    const parts = path.split('/');
    const name = parts.pop();
    const lang = parts.pop();
    const folder = parts.pop();
    if (folder !== name.slice(0, -3) + '_md_localized') throw Error(path);
    resources.set(lang + '/' + [...parts, name].join('/'), path);
}

// Native pages are compiled once. Resolve the same Markdown resources as the
// hosted pages, keeping the lesson path as context for identical English texts.
function explanation(base, url, card) {
    const original = relative(root, base) + '.md';
    let body = readFileSync(join(root, original), 'utf8').trim();
    for (const prefix of ['# ' + card.title + '\n', '**Try this:** ' + card.description, card.description]) {
        if (body.startsWith(prefix)) body = body.slice(prefix.length).trim();
    }
    const key = (body || 'Open Code to compare the source with the result in Example.') + '::[en' + url + ']';
    for (const [language, rows] of Object.entries(translations)) {
        const path = resources.get(language + "/" + original);
        if (path) rows[key] = readFileSync(join(root, path), 'utf8').trim();
    }
    return key;
}
catalog[0].sourceIcons = sourceIcons;
const paths = new Set();

function register(key, path, title, source) {
    const [mount, ...local] = path.split('/');
    const base = join(root, mount === 'gallery' ? '' : mount, 'pages', ...local);
    const url = '/' + mount + '/' + local.join('/');
    if (paths.has(url)) throw Error('Duplicate lesson ' + url);
    paths.add(url);
    const card = JSON.parse(readFileSync(base+'.json', 'utf8'));
    const data = existsSync(base+'_data.tytx') ? 'Some(include_str!('+quote(base+'_data.tytx')+'))' : 'None';
    const args = [url, title, base+'.rs'].map(quote);
    routes.push('lesson!('+[...args, data, card.presentation === 'content'].join(', ')+')');
    const profile = profiles[url] = {css:[], js:['/gallery/editorial.js','/gallery/gallery_view.js'].map(url=>({url,group:null})), resources:{}};
    if (/^pagestore-|^ai-|^chat-|^system-monitor-01$|^nested-branch$|^asqueel-only-/.test(key))
        profile.websocketUrl = '/gramlot/store';
    if (key === 'asqueel-only-01') profile.collections = ['selection_trial'];
    if (key === 'w26') {
        profile.resources['/gallery/tree-inset.css'] = join(root, 'gallery/tree-inset.css');
        profile.css.push('/gallery/tree-inset.css');
    }
    if (key === 'menu-trial') profile.collections = ['menu-trial'];
    for (const suffix of ['_aux.js', '.css']) {
        if (!existsSync(base + suffix)) continue;
        profile.resources[url + suffix] = base + suffix;
        if (suffix === '.css') profile.css.push(url+suffix);
        else profile.js.push({url:url+suffix,group:null});
    }
    const module = readFileSync(base+'.js', 'utf8');
    profile.locale = module.match(/static locale\s*=\s*['"]([^'"]+)/)?.[1];
    profile.timeZone = module.match(/static timeZone\s*=\s*['"]([^'"]+)/)?.[1];
    if (source) {
        const files = ['.rs','.py','.js','_aux.js','.css','_data.tytx','.md'].filter(s=>existsSync(base+s));
        const includes = files.map(s=>s === '.md' ? '(".md", '+quote(explanation(base, url, card))+')' :
            '('+quote(s)+', include_str!('+quote(base+s)+'))');
        if (card.sourceFiles) {
            const folder = sourceRoot(mount === 'gallery' ? root : join(root,mount), [card]);
            for (const helper of resolveSourceFiles(folder, card.sourceFiles)) {
                includes.push('('+quote(basename(helper))+', include_str!('+quote(helper)+'))');
            }
        }
        source.push(quote(url)+' => &['+includes.join(', ')+'],');
    }
    const requiresDb = /report_data\.rs/.test(readFileSync(base+'.rs', 'utf8')) && path.includes('/85-chart-reports/');
    const offline = offlineLesson(path);
    if (offline) {
        const downloads = join(out, 'shell/serverless');
        mkdirSync(downloads, {recursive:true});
        for (const ext of ['.html','.grmlt']) copyFileSync(directory+offline.stem+ext, join(downloads,offline.stem+ext));
    }
    return {key,title:card.title,description:card.description,tags:(card.tags ?? []).join(' '),url,requiresDb,offline};
}
const sources = [];
const appAssets = {
    css:['/themes/gramlot-index/theme.css','/gallery/gallery.css','/gallery/tree-inset.css'],
    js:['/gallery/guide_labels.js','/gallery/gallery_index_page.js'].map(url=>({url,group:null})), resources:{}
};
const runtime = fileURLToPath(new URL('../src/server/', import.meta.resolve('@gramlot/gramlot/runtime')));
profiles['/'] = {
    css:['/gallery/multi_frame_page.css', ...appAssets.css],
    js:['/gallery/multi_frame_page.js','/gallery/guide_labels.js','/start/index_aux.js'].map(url=>({url,group:null})),
    resources:Object.fromEntries(['css','js'].map(ext=>['/gallery/multi_frame_page.'+ext,join(runtime,'multi_frame_page.'+ext)]))
};
for (const section of catalog) {
    const home = '/'+section.mount+'/';
    profiles[home] = appAssets;
    routes.push('guide_page!('+quote(home)+', '+quote(section.title)+')');
    for (const group of section.groups) {
        for (const page of group.pages) {
            page.variants = page.variants.map(key => {
                const {path,title} = lessons.get(key);
                return register(key,path,title,sources);
            });
        }
    }
    // Reuse the hosted tree and filter the same lessons as the Rust runtime.
    const available = section.groups.flatMap(group => group.pages.flatMap(page => page.variants));
    function tree(withDatabase) {
        const ids = new Set(available.filter(v=>withDatabase || !v.requiresDb).map(v=>v.key));
        const excluded = new Set([...lessons.values()].filter(v=>!ids.has(v.key)).map(v=>v.path));
        return navigation(section.mount,excluded).toTytx('json');
    }
    section.navigation = tree(true);
    if (available.some(v=>v.requiresDb)) section.localNavigation = tree(false);
}
register('nested-branch','advanced_gallery/90-page_store/04_nested_branch','Nested customer branch');
routes.push('guide_page!("/", "Gallery Rust")');
for (const code of ['gallery','chart_gallery','tutorial_gallery','advanced_gallery','asqueel_gallery']) {

    copyFileSync(join(root,code==='gallery'?'':code,'catalog.json'),join(out,code==='gallery'?'catalog.json':code+'-catalog.json'));
}
writeFileSync(join(out,'routes.rs'),`{
    mod guide { include!(${quote(join(root,'gallery/guide.rs'))}); }
    const INDEX: &str = ${quote(quote(catalog))};
    fn files(path:&str) -> &'static [(&'static str,&'static str)] {
        match path { ${sources.join('\n')} _ => &[] }
    }
    vec![\n${routes.join(',\n')}\n]
}\n`);
writeFileSync(join(out,'lesson-profiles.json'), JSON.stringify(profiles));
writeFileSync(join(out, 'translations.json'), JSON.stringify(translations));
