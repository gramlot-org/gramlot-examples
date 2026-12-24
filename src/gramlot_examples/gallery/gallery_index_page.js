import {mountIndexPage} from '@gramlot/gramlot';

const phoneScreen = () => Math.min(screen.width, screen.height) < 600;
const variants = item => JSON.parse(item.attr.variants ?? '[]');

const label = key => gramlot.galleryLabels.text(key);

function translateNavigation(branch) {
    for (const item of branch.getNodes()) {
        const attrs = {};
        for (const key of ['title','heading','intro','hint']) {
            if (item.attr[key]) attrs[key] = label(item.attr[key]);
        }
        if (item.attr.variants) {
            attrs.variants = JSON.stringify(variants(item).map(v => ({...v, title:label(v.title)})));
        }
        item.setAttr(attrs);
        if (item.value) translateNavigation(item.value);
    }
}

function overview(pane, entry, navigation) {
    const {heading, intro} = entry.node.attr;
    const main = pane.main({padding:'1.25rem', max_width:'62rem', overflow:'auto', height:'100%', box_sizing:'border-box'});
    main.h1(heading);
    main.p(intro);
    const group = entry.path.split('.')[0];
    const home = group === 'overview';
    if (group === 'grid') {
        main.a(label('Charts · From grid to snapshots'), {
            href:'/gallery/05-charts/05-snapshots?wrapper=data,gallery', target:'_blank', rel:'noopener'});
    }
    if (home) {
        main.p(label('Open a group and choose a lesson. Switch variants to compare the results, explanations and code. Use Search to find a widget or lesson key.'));
        if (entry.node.attr.url === '#examples_gallery') main.a('Gramlot Studio', {href:'https://github.com/gramlot-org/gramlot-studio', target:'_blank'});
    }
    const list = main.div({display:'grid', grid_template_columns:'repeat(auto-fit,minmax(min(100%,17rem),1fr))', gap:'1rem'});
    for (const child of (home ? navigation : navigation.getItem(group)).getNodes()) {
        if (child.label === 'overview') continue;
        const path = home ? child.label+'.overview' : group+'.'+child.label;
        const item = list.div({min_width:0});
        item.button(child.attr.title).dataController({func:"gramlot.gallery_index.selectPage", path});
        const text = home ? child.value.getNode('overview').attr.intro :
            child.attr.hint || variants(child).map(v => v.title).join(' · ');
        item.p((child.attr.server ? label('Server') + ' · ' : '') + text, {margin:'0.45rem 0'});
    }
}

// Keep each variant's live example and code together when switching tabs.
function createEntry(node, entry) {
    const pane = node.parentNode.builder.wrapSource(entry.pane);
    if (entry.node.attr.intro) return overview(pane, entry, node.GET('.navigation'));
    const items = variants(entry.node);
    const state = 'index.variants.' + entry.path;
    const current = node.GET(state);
    if (!items.some(v => v.url === current)) node.SET(state, items[0].url);
    const tabs = items.length > 1 && pane.tabContainer({
        class:'gallery-variant-tabs', tabMode:'tabBar', tabPosition:'top', selectedPage:'^'+state, height:'100%'});
    for (const item of items) {
        const panel = tabs ? tabs.contentPane({title:item.title, pageName:item.url, height:'100%'}) : pane;
        panel.iframe({src:item.url, title:item.title, copy_paths:'_gramlot.settings',
            width:'100%', height:'100%', border:0, display:'block', loading:'lazy'});
    }
}

gramlot.addProxy('gallery_index', {
    selectPage(node, {path}) { node.SET("index.navigationSelection", path); },
    mountGuide(node) {
        // The enclosing gallery already provides Settings in its header.
        node.SET('index.standalone', window.parent === window);
        const search = node.parentNode.value.getNode('frame.left').value.forEach(item => {
            if (item.attr.id === 'index-navigation-search') return item;
        }, {deep:true});
        search.setAttr({placeholder:label('Search'), aria_label:label('Search')});
        translateNavigation(node.GET('.navigation'));
        mountIndexPage(gramlot.src.renderer, node.parentNode, undefined, undefined,
            {createEntry:entry => createEntry(node, entry)});
    },
    closePhoneDrawer(node) {
        if (phoneScreen()) node.SET('.navigationOpen', false);
    },
    openLesson(node, {url, navigation, tree, globalSearch}) {
        const relative = !url.startsWith('/') && !url.startsWith('#');
        const path = navigation.forEach((item, {_pathlist}) => {
            const match = variants(item).find(v => v.url === url ||
                (relative && v.url.slice(v.url.indexOf('/', 1) + 1) === url));
            if (match) url = match.url;
            if (item.attr.url === url || match) return _pathlist.join('.');
        }, {deep:true, kwargs:{_pathlist:[]}});
        if (!path) return;
        if (navigation.getNode(path).attr.variants) node.SET('.variants.'+path, url);
        if (globalSearch) {
            node.SET('.navigationSearch', '');
            if (!phoneScreen()) node.SET('.navigationOpen', true);
            if (node.GET('.navigationSelection') === path) gramlot.dom.getDomNode(tree).retrySelection();
        }
        node.SET('.navigationSelection', path);
    },
});
