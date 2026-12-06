import assert from 'node:assert/strict';
import test from 'node:test';
import {createRequire} from 'node:module';
// Use the codec owned by the tested runtime, including its registered Bag class.
const {fromTytx, toTytx} = await import(createRequire(import.meta.resolve('@gramlot/gramlot')).resolve('@genrojs/tytx'));
import {JSDOM} from 'jsdom';
import {buildGallery} from '../src/gramlot_examples/index.js';
import {fileURLToPath, pathToFileURL} from 'node:url';
import {GalleryPage} from '../src/gramlot_examples/gallery/gallery-page.js';
import {GalleryWorkspace} from '../src/gramlot_examples/gallery/workspace.js';
import {Page as NodeGalleryPage} from '../src/gramlot_examples/gallery/page.js';
import inputs from '@gramlot/gramlot/components/inputs';
import editors from '@gramlot/gramlot/components/editors';
import layout from '@gramlot/gramlot/components/layout';
import tree from '@gramlot/gramlot/components/tree';
import {Gramlot, GramlotBuilder} from '@gramlot/gramlot';
import {mountGallery, initializeNavigation} from '../src/gramlot_examples/gallery/browser/gallery.js';
import {logicSource} from '../src/gramlot_examples/gallery/browser/code-highlight.js';
import {readFileSync} from 'node:fs';
import {execFileSync} from 'node:child_process';
import {mountFrameSettings, SETTINGS_SET} from '../src/gramlot_examples/gallery/browser/gallery-settings.js';
import {mountFramePresentation} from '../src/gramlot_examples/gallery/browser/frame-theme.js';
import {THEME_READY, THEME_SET} from '@gramlot/gramlot/index-page-runtime';

test('the workspace owns one rail and the catalogue accepts its settings and navigation commands', () => {
    class Workspace extends GalleryWorkspace { static initialGallery = 'chart_gallery'; }
    class Catalogue extends GalleryPage {
        static workspaceGallery = 'chart_gallery';
        static families = [];
    }
    const collections = [inputs.toDocument(), layout.toDocument(), tree.toDocument()];
    const workspace = new GramlotBuilder(null, {collections});
    new Workspace().main(workspace.root);
    const initial = workspace.source.getNodeByAttr('destination_path', 'galleryWorkspace').attr.value;
    assert.equal(initial.getItem('active'), 'chart_gallery');
    assert.deepEqual(initial.getItem('opened').keys(), ['chart_gallery']);
    assert.equal(GalleryWorkspace.initialGallery, 'tutorial_gallery');
    assert.deepEqual(initial.getItem('urls').keys(), ['tutorial_gallery', 'gallery', 'chart_gallery', 'advanced_gallery', 'asqueel_gallery', 'documentation']);
    for (const command of ['navigation', 'tutorial_gallery', 'gallery', 'chart_gallery', 'advanced_gallery', 'book', 'inspector', 'settings', 'logout']) {
        assert.ok(workspace.source.getNodeByAttr('id', 'workspace-' + command));
    }
    const catalogue = new GramlotBuilder(null, {collections});
    new Catalogue().main(catalogue.root);
    assert.equal(catalogue.source.getNodeByAttr('id', 'gallery-rail'), null);
    for (const name of ['Navigation', 'Settings']) {
        const command = catalogue.source.getNodeByAttr('subscribe_gallery' + name, true);
        const path = '.' + name.toLowerCase() + 'Open';
        assert.equal(command.attr.script, `this.SET('${path}', !this.GET('${path}'))`);
    }
});

function fixture(logic = 'export class Logic { total(kwargs) { return "<b>"; } }', prepare = () => {}, {fullFeatureIndex = false} = {}) {
    const document = new JSDOM('<main id="gramlot-root"></main>', {url: 'https://gallery.test/py/index', pretendToBeVisual: true}).window.document;
    const {defaultView:window} = document;
    for (const name of ['window','document','MutationObserver','Window','HTMLElement','Node','getComputedStyle','customElements']) globalThis[name] = window[name];
    window.Range.prototype.getClientRects = () => [];
    window.Range.prototype.getBoundingClientRect = () => ({left:0,right:0,top:0,bottom:0,width:0,height:0});
    document.defaultView.HTMLDialogElement.prototype.show = function () { this.open=true; };
    document.defaultView.HTMLDialogElement.prototype.close = function () { this.open=false; };
    const media = new document.defaultView.EventTarget();
    media.matches = false;
    document.defaultView.matchMedia = () => media;
    document.defaultView.HTMLElement.prototype.scrollIntoView = function () {};
    document.defaultView.HTMLElement.prototype.showPopover = function () {};
    document.defaultView.ResizeObserver = class { observe() {} disconnect() {} unobserve() {} };
    // No layout engine, so no running CSS transition or animation (as the core layout-window helper).
    window.Element.prototype.getAnimations = () => [];
    const observers = new Set();
    document.defaultView.IntersectionObserver = class {
        targets = new Set();
        constructor(callback) { this.callback = callback; observers.add(this); }
        observe(element) { this.targets.add(element); }
        unobserve(element) { this.targets.delete(element); }
        disconnect() { this.targets.clear(); observers.delete(this); }
    };
    const visible = (id, shown = true) => {
        const target = document.getElementById(id);
        for (const observer of observers) if (observer.targets.has(target)) observer.callback([
            {target, isIntersecting: shown, intersectionRect: {width: shown ? 100 : 0, height: shown ? 100 : 0}},
        ]);
    };
    Object.defineProperty(document, 'fonts', {value: new document.defaultView.EventTarget()});
    const computed = document.defaultView.getComputedStyle.bind(document.defaultView);
    document.defaultView.getComputedStyle = element => {
        const style = computed(element);
        if (element.id === 'gallery') style.setProperty('--gallery-narrow', media.matches ? '1' : '0');
        return style;
    };
    media.addEventListener('change', () => document.defaultView.dispatchEvent(new document.defaultView.Event('resize')));
    // This fixture exercises retained lesson tabs with Multipage explicitly enabled.
    window.localStorage.setItem('gramlot.gallery.settings:/py/index:multipage', 'true');
    prepare(document.defaultView);
    class Page extends GalleryPage {
        static logoUrl = '/logo.svg';
        static families = [{key: 'html_svg', title: 'HTML / SVG', readme: '# HTML / SVG',
            examples: ['e01', 'e02'].map(key => ({key, title: key, description: "A working example", frameUrl: key,
                readme: '# Example\n\n**Description** <script>bad()</script><img onerror="bad()"> [bad](javascript:alert(3))',
                source: 'def hello():\n    return "<script>bad()</script>"', logic: null}))},
        {key: 'controllers', title: 'Controllers', readme: '# Controllers',
            examples: [{key: 'c01', title: 'c01', description: 'Named logic', frameUrl: 'c01', readme: '# Named', source: 'x = 1',
                otherSources:[
                    {language:'Rust', files:[{name:'sample.rs', language:'Rust', content:'fn main() {}'}]},
                    {language:'Python', files:[{name:'sample.py', language:'Python', content:'def main(): pass'}]},
                    {language:'Logic', shared:true, files:[{name:'c01.js', language:'JavaScript', content:logic}]},
                ]}]}];
    }
    const builder = new GramlotBuilder(null, {collections: [inputs.toDocument(), layout.toDocument(), tree.toDocument(), editors.toDocument()]});
    new Page().main(builder.root);
    if (!fullFeatureIndex) {
        // Most cases mount three lessons. Keep their linked feature cards and the welcome panel.
        // The Features case mounts and inspects the complete, production-generated stack.
        const details = builder.source.getNodeByAttr('id', 'feature-details').value;
        for (const panel of details.getNodes()) {
            if (panel.getAttr('pageName') !== 'welcome' && !panel.value.getNodeByAttr('class', 'feature-links')) {
                details.popNode(panel.label);
            }
        }
    }
    const calls = [];
    const transport = {async call(text) {
        const {id, contentType, name, params} = fromTytx(text);
        calls.push({name, ...params});
        if (contentType === 'data') return toTytx({id, contentType, value: new Page()[name](params)});
        const fragment = new GramlotBuilder(null, {collections: [inputs.toDocument(), layout.toDocument(), tree.toDocument(), editors.toDocument()]});
        new Page()[name](fragment.root, params);
        return toTytx({id, contentType, value: fragment.toTytx()});
    }, close() {}, dispose() {}};
    const app = new Gramlot({document, pageId: 'gallery', transport, collections: [inputs, layout, tree, editors]});
    app.src.logicRegistry.register(class Logic {
        galleryInitialize() { const renderer=this.page.src.renderer; initializeNavigation(renderer,renderer.elements.get(document.getElementById('gallery')).node); }
        galleryMount() {}
    }, {resource:'/index_aux.js'});
    app.src.startSource(builder.source);
    const renderer = app.src.renderer;
    const root = renderer.elements.get(document.getElementById('gallery')).node;
    renderer.elements.get(document.getElementById('gallery-inspector')).node.setAttr({disabled:false});
    const selections = [];
    const presentations = [];
    const behavior = mountGallery(renderer, root, {
        update: (entries, active) => selections.push({entries, active}),
        setPresentation: (docked, visible) => presentations.push({docked, visible}),
    });
    const get = id => document.getElementById(id);
    const navigation = key => get('gallery-navigation-tree').shadowRoot.querySelector(`[data-path="${key.startsWith('e') ? 'html_svg.' : key.startsWith('c0') ? 'controllers.' : ''}${key}"] > .row`);
    const source = id => renderer.elements.get(get(id)).node;
    const tab = (host, name) => [...get(host).shadowRoot.querySelectorAll('[role="tab"]')].find(el => el.textContent.trim() === name);
    const state = app.data.getItem('galleryIndex');
    return {app, renderer, document, get, source, root, behavior, selections, media, presentations, tab, state, calls, transport, visible, navigation};
}
const change = (f, id, value) => {
    const caption = f.source(id).getAttr('values').split(',').find(choice => choice.split(':')[0] === value).split(':')[1];
    f.get(id).choose({id:value, caption});
};
const drawer = (f, side) => f.get('gallery-regions').shadowRoot.querySelector(`[data-side="${side}"] .drawer`);
const key = (f, id, value) => f.get(id).dispatchEvent(new f.document.defaultView.KeyboardEvent('keydown', {key: value, bubbles: true}));

for (const url of ['https://gallery.test/', 'file:///gallery/']) {
    test(`lesson layout follows the frame lifecycle without owning its theme (${url})`, () => {
        const parent = new JSDOM(`<iframe src="${url}frame"></iframe>`, {url}).window;
        const child = parent.document.querySelector('iframe').contentWindow;
        child.document.write('<html><body><main id="gramlot-root"></main></body></html>');
        const builder = new GramlotBuilder();
        builder.root.script({id:'lesson-frame'});
        const app = new Gramlot({document:child.document, transport:false}).src.startSource(builder.source);
        try {
            const node = app.src.renderer.elements.get(child.document.getElementById('lesson-frame')).node;
            mountFramePresentation(app.src.renderer, node);
            const style = [...child.document.querySelectorAll('style')].find(element =>
                element.textContent.includes('.example-page.stack') && app.src.renderer.elements.has(element));
            assert.ok(style, 'the gallery owns its lesson layout');
            assert.doesNotMatch(style.textContent, /--gramlot-field-height:/);
            const origin = url.startsWith('file:') ? 'null' : 'https://gallery.test';
            const message = (source, origin, theme) => child.dispatchEvent(new child.MessageEvent('message',
                {source, origin, data:{type:THEME_SET, theme, appearance:'compact', palette:'default'}}));
            message(parent, 'https://foreign.test', 'dark');
            message(child, origin, 'dark');
            assert.notEqual(child.document.documentElement.dataset.theme, 'dark');
            app.data.setItem('draft.name', 'Retained');
            message(parent, origin, 'dark');
            assert.equal(child.document.documentElement.dataset.theme, 'dark');
            node.parentBag.popNode(node.label);
            assert.equal(style.isConnected, false);
            message(parent, origin, 'light');
            assert.equal(child.document.documentElement.dataset.theme, 'light');
            assert.equal(app.data.getItem('draft.name'), 'Retained');
        } finally { app.dispose(); parent.close(); }
    });
}

test('every shared example displays exactly its exported Logic class, never the alternative Page', async () => {
    const {families} = JSON.parse(readFileSync(new URL('../src/gramlot_examples/catalog.json', import.meta.url)));
    const routes = buildGallery().routes;
    const urls = families.flatMap(family => family.examples.map(example => pathToFileURL(routes[example.key].logic).href));
    // Node preserves the authored class source; Bun rewrites imported modules before execution.
    // Node is already required for the gallery build in both CI runtime jobs.
    const originals = JSON.parse(execFileSync('node', ['--input-type=module', '-e',
        "const result = {}; for (const url of JSON.parse(process.argv[1])) { const {Logic} = await import(url); result[url] = Logic ? Function.prototype.toString.call(Logic) : null; } console.log(JSON.stringify(result));",
        JSON.stringify(urls)], {encoding: 'utf8'}));
    let shown = 0;
    for (const family of families) for (const example of family.examples) {
        const url = pathToFileURL(routes[example.key].logic);
        const {Logic} = await import(url);
        const excerpt = logicSource(readFileSync(url, 'utf8'));
        // Tools mount directly and have no teaching Code tab; they may delegate to core Logic.
        if (example.presentation === 'tool') continue;
        const hasMethods = Logic && Reflect.ownKeys(Logic.prototype).some(name => name !== 'constructor');
        if (hasMethods) {
            assert.equal(excerpt, `export ${originals[url.href]}`, example.key);
            shown++;
        } else assert.equal(excerpt, null, example.key);
    }
    assert.ok(shown > 0, 'The catalogue must exercise at least one Logic excerpt');
});

test('built frame agent serves live Data copies to a named connection and releases its port', async () => {
    const parent = new JSDOM('<iframe></iframe>', {url:'http://localhost/'});
    const window = parent.window.document.querySelector('iframe').contentWindow;
    parent.window.postMessage=()=>{};
    window.document.body.innerHTML='<main id="gramlot-root"></main>';
    const app = new Gramlot({document:window.document,transport:false});
    window.gramlot=app;
    const builder=new GramlotBuilder();builder.root.script({id:'frame-bootstrap'});
    app.src.startSource(builder.toTytx());
    Object.defineProperty(window.document,'currentScript',{value:window.document.getElementById('frame-bootstrap'),configurable:true});
    const port=new window.EventTarget(),messages=[];
    let closed=false;
    port.postMessage=message=>messages.push(app.data.constructor.fromTytx(message,'json').asDict());port.start=()=>{};port.close=()=>{closed=true;};
    // The panel side of the dataBinder protocol: one binder on the `data` branch of the page copies.
    const send=message=>{
        const wire=new app.data.constructor();
        for (const [name,value] of Object.entries(message)) wire.setItem(name,value);
        port.dispatchEvent(new window.MessageEvent('message',{data:wire.toTytx('json')}));
    };
    const binder=op=>messages.filter(m=>m.op===op&&m.binderId==='panel-data');
    try {
        app.data.setItem('name','Ada');
        const bundle=readFileSync(new URL('../src/gramlot_examples/gallery/dist/frame.js',import.meta.url),'utf8');
        new Function('window','document',bundle)(window,window.document);
        await settle();
        const connect=new window.MessageEvent('message',{source:parent.window,data:{type:'gallery:inspector-connect'}});
        Object.defineProperty(connect,'ports',{value:[port]});
        window.dispatchEvent(connect);
        await settle();
        send({op:'subscribe',binderId:'panel-data',path:'data'});
        const [snapshot]=binder('snapshot');
        const copy=snapshot.value.getNode('name');
        assert.equal(copy.getValue(),'Ada');
        assert.notEqual(snapshot.value,app.data,'the panel receives a copy, never the page Bag');
        const id=copy.getAttr('_inspector').id;
        app.data.setItem('name','Grace');await settle();
        const change=binder('change').filter(m=>m.path==='name'&&m.evt==='upd_value').at(-1);
        assert.equal(change.value,'Grace');
        assert.equal(change.attr._inspector.id,id,'the copy keeps the identity of the observed node');
        assert.equal(window.document.querySelector('gramlot-tools-inspector'),null,'the frame hosts an agent, not a duplicate inspector UI');
        app.dispose();assert.equal(closed,true);assert.equal(messages.at(-1).op,'closed');
    } finally {app.dispose();parent.window.close();}
});

test('frame settings override Source label positions and restore authored pointers', t => {
    const parent = new JSDOM('<iframe src="/lesson"></iframe>', {url:'https://gallery.test/'}).window;
    const child = parent.document.querySelector('iframe').contentWindow;
    child.document.write('<html><body><main id="gramlot-root"></main></body></html>');
    const builder = new GramlotBuilder();
    builder.root.div({id: 'labelled', lbl: 'Example', lbl_position: '^position', lbl_width: '^labelWidth', box_padding: '8px', box_c_width: '^fieldWidth'});
    builder.root.script({id: 'settings-owner'});
    builder.data.setItem('position', 'TL');
    const app = new Gramlot({document: child.document, transport: false}).src.startSource(builder.source);
    t.after(() => { app.dispose(); parent.close(); });
    const renderer = app.src.renderer;
    const owner = renderer.elements.get(child.document.getElementById('settings-owner')).node;
    const node = renderer.elements.get(child.document.getElementById('labelled')).node;
    mountFrameSettings(renderer, owner);
    const message = (source, labelPosition) => child.dispatchEvent(new child.MessageEvent('message', {source, data: {type: SETTINGS_SET, labelPosition}}));
    message(child, 'R'); message(parent, 'bad');
    assert.equal(node.getAttr('lbl_position'), '^position');
    message(parent, 'R'); assert.equal(node.getAttr('lbl_position'), 'R');
    message(parent, 'L');
    assert.equal(node.getAttr('box_l_text_align'), null);
    assert.equal(node.getAttr('lbl_width'), '^labelWidth');
    assert.equal(node.getAttr('box_grid_template_columns'), null);
    assert.equal(node.getAttr('box_padding'), '8px');
    assert.equal(node.getAttr('box_c_width'), '^fieldWidth');
    message(parent, 'L'); // Repeated settings must not replace the authored snapshot.
    message(parent, 'BC');
    assert.equal(node.getAttr('box_padding'), '8px');
    assert.equal(node.getAttr('box_c_width'), '^fieldWidth');
    assert.equal(node.getAttr('box_grid_template_columns'), null);
    assert.equal(node.getAttr('lbl_width'), '^labelWidth');
    assert.equal(node.getAttr('width'), null);
    message(parent, 'L'); message(parent, 'example');
    assert.equal(node.getAttr('box_padding'), '8px');
    assert.equal(node.getAttr('box_c_width'), '^fieldWidth');
    assert.equal(node.getAttr('lbl_position'), '^position');
    message(parent, 'BC'); owner.parentBag.popNode(owner.label);
    assert.equal(node.getAttr('lbl_position'), '^position');
    message(parent, 'R'); assert.equal(node.getAttr('lbl_position'), '^position');
});


test('the gallery footer omits the ZIP link even when a deployment URL is supplied', () => {
    for (const url of [null, '/downloads/gallery.zip']) {
        class HostedPage extends GalleryPage { static serverlessDownloadUrl = url; }
        const builder = new GramlotBuilder(null, {collections:[layout.toDocument(),inputs.toDocument()]});
        new HostedPage().settings(builder.root);
        const links = builder.source.getNodes().filter(node => node.nodeTag === 'a');
        assert.equal(links.length, 0);
    }
});


const settle = () => new Promise(resolve => setTimeout(resolve, 0));
async function renderedDescription(f, id) {
    for (let attempt=0;attempt<200;attempt++) {
        const heading=f.document.querySelector(`${id} h1`);
        if (heading) return heading;
        await new Promise(resolve=>setTimeout(resolve,10));
    }
    assert.fail(`Markdown description did not render: ${id}`);
}
const setup = async (t, ...args) => {
    const f = fixture(...args);
    t.after(() => { f.app.dispose(); f.document.defaultView.close(); });
    await settle();
    for (const row of f.get('gallery-navigation-tree').shadowRoot.querySelectorAll('.branch > .row')) row.querySelector('button').click();
    await settle();
    f.calls.length = 0;
    return f;
};
const pressTab = (f, host, name, key) => f.tab(host, name).dispatchEvent(
    new f.document.defaultView.KeyboardEvent('keydown', {key, bubbles: true}));

// The complete Features index builds every card in jsdom; this is a functional test.
const galleryFixtureTimeout = 90000;
test('shared containers own page selection and lazy frames retain identity', {timeout: galleryFixtureTimeout}, async t => {
    const f = await setup(t);
    assert.equal(f.document.querySelectorAll('#index-pages iframe').length, 0);
    assert.equal(f.get('gallery-introduction').hidden, false);
    assert.equal(f.get('index-pages').hidden, true);
    assert.equal(f.get('index-pages').children.length, 0);
    assert.equal(f.calls.length, 0);
    assert.equal(f.get('index-pages').localName, 'gramlot-tab-container');
    f.navigation('e01').click();
    await settle();
    const frame = f.get('frame-e01');
    assert.equal(f.state.getItem('active'), 'e01');
    assert.equal(f.source('frame-e01').getAttr('src'), 'e01');
    f.navigation('e02').click(); f.tab('index-pages', 'e01').click();
    await settle();
    assert.equal(f.get('frame-e01'), frame);
    assert.equal(f.state.getItem('active'), 'e01');
    assert.equal(f.selections.at(-1).active, 'e01');
    assert.equal(f.tab('index-pages', 'e02').getAttribute('aria-selected'), 'false');
});

test('rebuilt gallery reattaches behavior and retains selection and opened Source panels', {timeout: galleryFixtureTimeout}, async t => {
    const f = await setup(t);
    f.navigation('e01').click();
    f.navigation('e02').click();
    await settle();
    f.renderer.freeze(f.root);
    f.renderer.unfreeze(f.root);
    await settle();
    mountGallery(f.renderer, f.root, {update() {}, setPresentation() {}});
    await settle();
    assert.equal(f.state.getItem('active'), 'e02');
    assert.ok(f.state.getItem('opened').getNodes().some(node=>node.attr.url==='e01'));
    assert.equal(f.tab('index-pages', 'e02').getAttribute('aria-selected'), 'true');
    assert.equal(f.source('frame-e01').getAttr('src'), 'e01');
    f.tab('index-pages', 'e01').click();
    await settle();
    assert.equal(f.state.getItem('active'), 'e01');
    assert.equal(f.tab('index-pages', 'e01').getAttribute('aria-selected'), 'true');
});

test('families auto-collapse siblings; small-screen navigation stays open until an example is selected', {timeout: galleryFixtureTimeout}, async t => {
    const f = await setup(t);
    const family = f.navigation('controllers').parentElement;
    assert.equal(family.getAttribute('aria-expanded'), 'true');
    assert.equal(f.navigation('html_svg').parentElement.getAttribute('aria-expanded'), 'false');
    f.media.matches = true; f.media.dispatchEvent(new f.document.defaultView.Event('change'));
    f.get('gallery-navigation-button').click(); await settle();
    f.navigation('controllers').click(); await settle();
    assert.equal(drawer(f, 'left').getAttribute('aria-expanded'), 'true');
    f.navigation('controllers').querySelector('button').click(); await settle();
    assert.equal(f.navigation('controllers').parentElement.getAttribute('aria-expanded'), 'false');
    assert.equal(f.get('index-sidebar').hidden, false);
    f.navigation('controllers').querySelector('button').click(); await settle();
    f.navigation('c01').click(); await settle();
    assert.equal(drawer(f, 'left').getAttribute('aria-expanded'), 'false');
    assert.equal(f.get('gallery-center').hidden, false);
});

test('Explanation and source tabs preserve frames, sanitize prose and retain literal code', {timeout: galleryFixtureTimeout}, async t => {
    const f = await setup(t);
    f.navigation('e01').click();
    await settle();
    const frame = f.get('frame-e01');
    f.tab('preview-e01', 'Explanation').click();
    f.visible('description-e01'); f.visible('codepane-e01');
    await settle();
    assert.equal(f.tab('preview-e01', 'Example').getAttribute('aria-selected'), 'false');
    assert.equal(f.get('readme-e01').querySelector('script, [onerror], [href^="javascript:"]'), null);
    assert.equal((await renderedDescription(f, '#readme-e01')).textContent, 'Example');
    assert.match(f.source('code-e01').attr.value, /<script>bad\(\)<\/script>/);
    assert.equal(f.get('code-e01').querySelector('script'), null);
    f.tab('preview-e01', 'Example').click();
    await settle();
    assert.equal(f.get('frame-e01'), frame);
    f.navigation('c01').click();
    await settle();
    f.visible('codepane-c01'); await settle();
    const languages = [...f.get('code-tabs-c01').shadowRoot.querySelectorAll('[role=tab]')];
    // The three languages are alternatives; the shared Logic follows them.
    assert.deepEqual(languages.map(tab => tab.textContent.trim()), ['Python', 'JavaScript', 'Rust', 'Logic']);
    assert.equal(f.tab('code-tabs-c01', 'JavaScript').getAttribute('aria-selected'), 'true');
    f.tab('code-tabs-c01', 'Logic').click();
    await settle();
    assert.equal(f.tab('code-tabs-c01', 'Logic').getAttribute('aria-selected'), 'true');
    f.navigation('e01').click(); f.tab('index-pages', 'c01').click();
    await settle();
    assert.equal(f.tab('code-tabs-c01', 'Logic').getAttribute('aria-selected'), 'true');
    pressTab(f, 'code-tabs-c01', 'Logic', 'Home');
    await settle();
    assert.equal(f.tab('code-tabs-c01', 'Logic').getAttribute('aria-selected'), 'false');
});

test('tabs and the tree retain built-in keyboard navigation independently of the legacy link preference', {timeout: galleryFixtureTimeout}, async t => {
    const f = await setup(t);
    f.navigation('e01').click(); f.navigation('e02').click();
    await settle();
    pressTab(f, 'index-pages', 'e02', 'Home');
    const first = f.tab('index-pages', 'e01');
    assert.equal(first.getRootNode().activeElement, first);
    assert.equal(f.state.getItem('active'), 'e02', 'a tab bar moves keyboard focus before activation');
    first.click(); // Native button activation from Space/Enter is not synthesized by jsdom.
    await settle();
    assert.equal(f.state.getItem('active'), 'e01');
    assert.equal(f.get('gallery-navigation-tree').shadowRoot.querySelectorAll('[role=treeitem][tabindex="0"]').length, 1);
    f.get('keyboard-navigation').control.click();
    await settle();
    assert.equal(f.get('gallery-navigation-tree').shadowRoot.querySelectorAll('[role=treeitem][tabindex="0"]').length, 1);
    pressTab(f, 'index-pages', 'e01', 'End');
    const last = f.tab('index-pages', 'e02');
    assert.equal(last.getRootNode().activeElement, last);
    last.click();
    await settle();
    assert.equal(f.state.getItem('active'), 'e02');
});

test('Code is a detachable third tab; docking retains file selection and the running example', {timeout: galleryFixtureTimeout}, async t => {
    const f = await setup(t);
    f.navigation('c01').click(); await settle();
    const frame = f.get('frame-c01'), preview = f.get('preview-c01');
    assert.equal(f.get('index-code'), null);
    assert.deepEqual([...preview.shadowRoot.querySelectorAll('[role=tab]')].map(tab => tab.textContent), ['Example','Explanation','Code']);
    f.tab('preview-c01','Code').click(); f.visible('codepane-c01'); await settle();
    f.tab('code-tabs-c01','Logic').click(); await settle();
    const code = f.get('codepane-c01');
    f.tab('preview-c01','Code').dispatchEvent(new f.document.defaultView.KeyboardEvent('keydown',{key:'Enter',shiftKey:true})); await settle();
    assert.ok(preview.shadowRoot.querySelector('dialog[open]'));
    assert.equal(f.get('codepane-c01'),code); assert.equal(f.get('frame-c01'),frame);
    assert.equal(f.tab('preview-c01','Example').getAttribute('aria-selected'),'true');
    preview.shadowRoot.querySelector('[aria-label="Close window"]').click(); await settle();
    assert.equal(preview.shadowRoot.querySelector('dialog'),null);
    assert.equal(f.tab('preview-c01','Code').getAttribute('aria-selected'),'true');
    assert.equal(f.tab('code-tabs-c01','Logic').getAttribute('aria-selected'),'true');
    f.get('gallery-navigation-button').click(); await settle();
    const preferences = f.document.defaultView.localStorage.getItem('gramlot.gallery.preferences:/py/index');
    assert.equal(JSON.parse(preferences).navigationVisible, false);
});

test('gallery settings persist theme, palette and lesson preferences across a new window', {timeout: galleryFixtureTimeout}, async t => {
    const f = await setup(t);
    change(f, 'index-theme', 'dark');
    change(f, 'index-appearance', 'mimi');
    change(f, 'index-palette', 'joanna');
    change(f, 'gallery-label-position', 'L');
    assert.equal(f.document.documentElement.getAttribute('data-theme'), 'dark');
    f.navigation('e01').click(); await settle();
    const frame = f.get('frame-e01'), window = f.document.defaultView;
    const messages = [];
    frame.contentWindow.postMessage = (data, origin) => messages.push({data, origin});
    const ready = (source, origin) => window.dispatchEvent(new window.MessageEvent('message',
        {source, origin, data:{type:THEME_READY}}));
    ready(frame.contentWindow, 'https://foreign.test');
    ready(window, 'https://gallery.test');
    assert.equal(messages.length, 0);
    ready(frame.contentWindow, 'https://gallery.test');
    assert.deepEqual(messages.at(-1), {origin:'https://gallery.test',
        data:{type:THEME_SET, theme:'dark', appearance:'mimi', palette:'joanna'}});
    const saved = window.localStorage;
    const g = await setup(t, undefined, w => {
        for (let index = 0; index < saved.length; index++) {
            const key = saved.key(index);
            w.localStorage.setItem(key, saved.getItem(key));
        }
    });
    assert.equal(g.state.getItem('labelPosition'), 'L');
    assert.equal(g.get('index-appearance').readControlValue(), 'mimi');
    assert.equal(g.get('index-theme').readControlValue(), 'dark');
    assert.equal(g.get('index-palette').readControlValue(), 'joanna');
    change(g, 'index-palette', 'default');
    assert.equal(g.get('index-appearance').readControlValue(), 'mimi');
    assert.equal(g.get('index-theme').readControlValue(), 'dark');
    assert.equal(g.state.getItem('palette'), 'default');
});

// Give each storage case its own fixture lifetime and timeout budget.
for (const saved of ['{', 'null', '[]', '{"appearance":"unknown","theme":"system","sidebarWidth":"320"}', '{"palette":["mimi"]}', '{"palette":"__proto__"}']) {
    test(`invalid browser preferences retain usable defaults: ${saved}`, {timeout: galleryFixtureTimeout}, async t => {
        const f = await setup(t, undefined, w => w.localStorage.setItem('gramlot.gallery.preferences:/py/index', saved));
        assert.equal(f.get('index-appearance').readControlValue(), 'compact');
        assert.equal(f.get('index-theme').readControlValue(), 'light');
        assert.equal(f.get('index-palette').readControlValue(), 'default');
        assert.equal(f.source('index-sidebar').getAttr('width'), '240px');
    });
}
for (const name of ['SecurityError', 'QuotaExceededError']) {
    test(`unavailable browser storage retains usable controls: ${name}`, {timeout: galleryFixtureTimeout}, async t => {
        const f = await setup(t, undefined, w => Object.defineProperty(w, 'localStorage', {value: {
            getItem() { if (name === 'SecurityError') throw new w.DOMException('Unavailable', name); return null; },
            setItem() { throw new w.DOMException('Unavailable', name); },
        }}));
        change(f, 'index-theme', 'dark'); f.navigation('e01').click();
        await settle();
        assert.equal(f.get('gallery-single').hidden, false);
        assert.equal(f.get('frame-single').getAttribute('src'), 'e01');
    });
}

test('phone Code tab and inspector retain the same frame and restore desktop navigation', {timeout: galleryFixtureTimeout}, async t => {
    const f = await setup(t, null, w => { w.matchMedia().matches = true; });
    f.get('gallery-navigation-button').click(); f.navigation('e01').click();
    await settle();
    const frame = f.get('frame-e01'), source = f.source('frame-e01'), win = frame.contentWindow;
    win.retainedDraft = 'Unsaved';
    f.tab('preview-e01','Code').click(); await settle();
    assert.equal(f.tab('preview-e01','Code').getAttribute('aria-selected'),'true');
    for (const view of ['inspector', 'example']) {
        f.get('gallery-inspector').click();
    await settle();
        assert.equal(f.get('gallery').getAttribute('data-mobile-view'), view);
        assert.equal(f.get('frame-e01'), frame); assert.equal(f.source('frame-e01'), source);
        assert.equal(frame.contentWindow, win); assert.equal(win.retainedDraft, 'Unsaved');
    }
    f.get('gallery-navigation-button').click(); key(f, 'gallery-inspector', 'Escape');
    await settle();
    assert.equal(drawer(f, 'left').getAttribute('aria-expanded'), 'false');
    f.media.matches = false; f.media.dispatchEvent(new f.document.defaultView.Event('change'));
    assert.equal(f.get('gallery').hasAttribute('data-mobile-view'), false);
    assert.equal(drawer(f, 'left').getAttribute('aria-expanded'), 'true');
    f.behavior.dispose();
    f.media.matches = true; f.media.dispatchEvent(new f.document.defaultView.Event('change'));
    assert.equal(f.get('gallery').hasAttribute('data-mobile-view'), false);
});

test('empty Logic is hidden and closing gallery behavior detaches navigation', {timeout: galleryFixtureTimeout}, async t => {
    const f = await setup(t, 'export class Logic {}');
    assert.equal(f.get('logic-panel-c01'), null);
    f.navigation('c01').click();
    await settle();
    f.visible('codepane-c01'); await settle();
    assert.equal(f.get('code-files-c01'), null);
    f.navigation('e01').click();
    await settle();
    f.behavior.dispose();
    f.navigation('e02').click();
    await settle();
    assert.equal(f.get('frame-e02'), null);
});


test('repeated clicks create one Source panel and request each view once', {timeout: galleryFixtureTimeout}, async t => {
    const f = await setup(t);
    f.navigation('e01').click(); f.navigation('e01').click(); f.navigation('e01').click();
    await settle();
    const frame = f.get('frame-e01');
    frame.contentWindow.draft = 'Retain me';
    f.navigation('e02').click(); await settle();
    f.navigation('e01').click(); await settle();
    assert.equal(f.get('frame-e01'), frame);
    assert.equal(frame.contentWindow.draft, 'Retain me');
    assert.equal(f.calls.filter(call => call.selection?.getNode('#0').attr.key === 'e01').length, 1);
    assert.equal(f.document.querySelectorAll('#panel-e01').length, 1);
    assert.equal(f.get('index-pages').children.length, 2);
});

test('out-of-order lesson replies do not override the latest selection', {timeout: galleryFixtureTimeout}, async t => {
    const f = await setup(t);
    const call = f.transport.call;
    let release;
    const held = new Promise(resolve => { release = resolve; });
    f.transport.call = async text => {
        if (fromTytx(text).params.selection?.getNode('#0').attr.key === 'e01') await held;
        return call(text);
    };
    f.navigation('e01').click(); f.navigation('e02').click();
    await settle();
    assert.equal(f.state.getItem('active'), 'e02');
    release(); await settle();
    assert.equal(f.state.getItem('active'), 'e02');
    f.navigation('e01').click(); await settle();
    assert.equal(f.state.getItem('active'), 'e01');
    assert.equal(f.calls.filter(call => call.selection?.getNode('#0').attr.key === 'e01').length, 1);
});

test('failed lesson removes incomplete Source and can be retried', {timeout: galleryFixtureTimeout}, async t => {
    const f = await setup(t);
    const call = f.transport.call;
    f.transport.call = async () => { throw new Error('Connection interrupted'); };
    f.navigation('e01').click(); await settle();
    assert.equal(f.get('panel-e01'), null);
    assert.equal(f.get('codepane-e01'), null);
    assert.equal(f.state.getItem('active'), null);
    assert.match(f.get('gallery-load-status').textContent, /retry/);
    f.transport.call = call;
    f.navigation('e01').click(); await settle();
    assert.equal(f.state.getItem('active'), 'e01');
    assert.equal(f.get('gallery-load-status').textContent, '');
});

test('hidden teaching content makes no requests; visible content never delays the frame and loads once', {timeout: galleryFixtureTimeout}, async t => {
    const f = await setup(t);
    f.navigation('e01').click(); await settle();
    const frame = f.get('frame-e01');
    assert.equal(frame.getAttribute('src'), 'e01');
    assert.equal(f.get('readme-e01'), null);
    assert.equal(f.get('code-e01'), null);
    assert.deepEqual(f.calls.map(c => c.view ?? 'example'), ['example']);
    f.visible('codepane-e01', false); f.visible('description-e01', false); await settle();
    assert.equal(f.calls.length, 1);
    const call = f.transport.call;
    let release;
    const held = new Promise(resolve => { release = resolve; });
    f.transport.call = async text => { if (fromTytx(text).params.view === 'code') await held; return call(text); };
    f.visible('codepane-e01'); f.visible('codepane-e01', false); f.visible('codepane-e01');
    await settle();
    assert.equal(f.get('frame-e01'), frame);
    assert.equal(f.state.getItem('active'), 'e01');
    f.visible('description-e01'); await settle();
    await renderedDescription(f, '#readme-e01');
    release(); await settle();
    assert.equal(f.get('code-e01').localName, 'gramlot-code-mirror');
    assert.equal(f.source('code-e01').attr.readonly, true);
    for (let i = 0; i < 3; i++) for (const id of ['codepane-e01', 'description-e01']) {
        f.visible(id, false); f.visible(id);
    }
    await settle();
    assert.deepEqual(f.calls.map(c => c.view ?? 'example'), ['example', 'description', 'code']);
});

test('secondary content failure retains the running example and retries on reopening', {timeout: galleryFixtureTimeout}, async t => {
    const f = await setup(t);
    f.navigation('e01').click(); await settle();
    const frame = f.get('frame-e01'); frame.contentWindow.draft = 'Keep me';
    const call = f.transport.call;
    f.transport.call = async text => {
        if (fromTytx(text).params.view === 'description') throw new Error('Offline');
        return call(text);
    };
    f.visible('description-e01'); await settle();
    assert.match(f.get('description-e01').textContent, /retry/);
    assert.equal(f.get('frame-e01'), frame);
    f.transport.call = call;
    f.visible('description-e01', false); f.visible('description-e01'); await settle();
    await renderedDescription(f, '#readme-e01');
    assert.equal(frame.contentWindow.draft, 'Keep me');
});

test('remount while loading reuses the pending Source request and formats its result', {timeout: galleryFixtureTimeout}, async t => {
    const f = await setup(t);
    f.navigation('e01').click(); await settle();
    const call = f.transport.call;
    let release, requested = 0;
    const held = new Promise(resolve => { release = resolve; });
    f.transport.call = async text => { requested++; await held; return call(text); };
    f.visible('codepane-e01'); await settle();
    f.behavior.dispose();
    const behavior = mountGallery(f.renderer, f.root, {update() {}, setPresentation() {}});
    t.after(() => behavior.dispose());
    f.visible('codepane-e01'); await settle();
    assert.equal(requested, 1);
    release(); await settle();
    assert.equal(f.get('code-e01').localName, 'gramlot-code-mirror');
    assert.equal(f.source('code-e01').attr.readonly, true);
});


test('gallery sections are unresolved until tree expansion and use the resolver cache on reopening', {timeout: galleryFixtureTimeout}, async t => {
    const f = fixture(); t.after(() => f.app.dispose()); await settle();
    assert.equal(f.calls.length, 0);
    const section = f.app.data.getNode('galleryIndex.navigation.html_svg');
    assert.equal(section.staticValue, null);
    assert.ok(section.resolver);
    f.navigation('html_svg').querySelector('button').click(); await settle();
    assert.ok(f.navigation('e01'));
    assert.equal(f.calls.filter(c => c.name === 'navigation_section').length, 1);
    f.navigation('html_svg').querySelector('button').click(); await settle();
    f.navigation('html_svg').querySelector('button').click(); await settle();
    assert.equal(f.calls.filter(c => c.name === 'navigation_section').length, 1);
});


test('settings use a nonmodal floating formlet and close back into the toolbar', {timeout: galleryFixtureTimeout}, async t => {
    const f = await setup(t);
    const settings = f.get('gallery-settings');
    assert.equal(settings.localName, 'gramlot-floating-pane');
    assert.equal(settings.querySelector('gramlot-formlet'), f.get('index-theme').closest('gramlot-formlet'));
    assert.equal(f.source('gallery-settings').getAttr('open'), '^.settingsOpen');
    assert.equal(drawer(f, 'left').style.display, 'none');
    assert.equal(settings.hasAttribute('popover'), false);
    assert.equal(f.get('gallery-settings-toggle'), null);
    assert.ok(f.get('gallery-inspector').closest('#gallery-rail'));
    assert.equal(f.source('gallery-inspector').getAttr('caption'), 'Inspector');
    assert.equal(f.get('gallery-inspector').nextElementSibling.id, 'gallery-settings-button');
    assert.equal(f.source('gallery-settings').getAttr('region'), null);
    f.get('gallery-settings-button').click(); await settle();
    assert.equal(settings.shell.open, true);
    change(f, 'index-theme', 'dark');
    assert.equal(f.state.getItem('theme'), 'dark');
    settings.closeButton.click(); await settle();
    assert.equal(settings.shell.open, false);
    assert.equal(f.state.getItem('settingsOpen'), false);
    assert.equal(f.get('gallery-settings-button').getAttribute('aria-checked'), 'false');

});


test('a Markdown directory index opens as sanitized content without expanding its resolver', {timeout: galleryFixtureTimeout}, async t => {
    const f = await setup(t);
    const node = f.app.data.getNode('galleryIndex.navigation.html_svg');
    node.setAttr({title:'Markdown overview', url:'pages/00-html_svg/07-markdown_index/00-index',
        markdown:'# Markdown overview\n\n**Readable** <script>bad()</script><img onerror="bad()">'});
    const before = f.calls.filter(c => c.name === 'navigation_section').length;
    f.navigation('html_svg').click(); await settle();
    await renderedDescription(f, '.gallery-directory-markdown');
    const description = f.document.querySelector('.gallery-directory-markdown');
    assert.equal(description.querySelector('h1').textContent, 'Markdown overview');
    assert.equal(description.querySelector('strong').textContent, 'Readable');
    assert.equal(description.querySelector('script,[onerror]'), null);
    assert.equal(f.calls.filter(c => c.name === 'navigation_section').length, before);
    assert.equal(f.get('gallery-introduction').hidden, true);
    assert.equal(f.get('index-pages').hidden, false);
});


test('logicSource: a module without Logic, or with an empty one, shows no tab', () => {
    const shared = "export {TreeStoreLogic as Logic} from '@gramlot/gramlot';";
    assert.equal(logicSource(shared), shared);
    assert.equal(logicSource('export class Page {}\n'), null);
    assert.equal(logicSource('export class Page {}\n\nexport class Logic {}\n'), null);
    assert.equal(logicSource('export class Page {}\nexport class Logic { total() {} }\n'), 'export class Logic { total() {} }');
    assert.throws(() => logicSource('export class Logic {}\nexport class Logic {}\n'), /one final exported Logic/);
});


test('one icon toolbar moves between left and bottom without recreating open lessons', {timeout: galleryFixtureTimeout}, async t => {
    const f = await setup(t);
    const rail = f.get('gallery-rail');
    assert.equal(f.get('gallery-frame').localName, 'gramlot-frame-pane');
    assert.equal(f.source('gallery-rail-region').getAttr('region'), 'left');
    assert.equal(f.get('gallery-navigation-button').getAttribute('aria-checked'), 'true');
    f.get('gallery-navigation-button').click();
    assert.equal(drawer(f, 'left').getAttribute('aria-expanded'), 'false');
    assert.equal(f.state.getItem('navigationOpen'), false);
    f.get('gallery-navigation-button').click();
    assert.equal(drawer(f, 'left').getAttribute('aria-expanded'), 'true');
    f.navigation('e01').click(); await settle();
    const frame = f.get('frame-e01'), source = f.source('frame-e01');
    frame.contentWindow.retainedDraft = 'Still here';
    f.get('gallery-settings-button').click();
    assert.equal(f.state.getItem('settingsOpen'), true);
    await settle(); f.get('gallery-settings').closeButton.click(); await settle();
    assert.equal(f.state.getItem('settingsOpen'), false);
    f.get('gallery-settings-button').click();
    assert.equal(f.state.getItem('settingsOpen'), true, 'toolbar reopens a floating closed by its titlebar');
    f.get('gallery-settings-button').click();
    assert.equal(f.state.getItem('settingsOpen'), false);
    Object.assign(f.document.defaultView, {innerWidth:390, innerHeight:844});
    f.media.matches = true; f.media.dispatchEvent(new f.document.defaultView.Event('change'));
    assert.equal(f.get('gallery-rail'), rail);
    assert.equal(f.source('gallery-rail-region').getAttr('region'), 'bottom');
    assert.equal(rail.getAttribute('aria-orientation'), 'horizontal');
    f.get('gallery-navigation-button').click();
    assert.equal(f.state.getItem('menu'), true);
    f.get('gallery-navigation-button').click();
    assert.equal(f.state.getItem('menu'), false);
    f.media.matches = false; f.media.dispatchEvent(new f.document.defaultView.Event('change'));
    assert.equal(f.source('gallery-rail-region').getAttr('region'), 'left');
    assert.equal(rail.getAttribute('aria-orientation'), 'vertical');
    assert.equal(f.get('frame-e01'), frame);
    assert.equal(f.source('frame-e01'), source);
    assert.equal(frame.contentWindow.retainedDraft, 'Still here');
});


test('toolbar placement uses proportions and explicit choices without resetting the active mobile view', {timeout: galleryFixtureTimeout}, async t => {
    const f = await setup(t, null, w => {w.matchMedia().matches=true;Object.assign(w,{innerWidth:390,innerHeight:844});});
    const window=f.document.defaultView,rail=f.get('gallery-rail');
    assert.equal(f.state.getItem('toolbarPosition'),'auto');
    assert.equal(f.source('gallery-rail-region').getAttr('region'),'bottom');
    f.get('gallery-navigation-button').click();
    assert.equal(f.state.getItem('menu'),true);
    Object.assign(window,{innerWidth:844,innerHeight:390});
    window.dispatchEvent(new window.Event('resize'));
    assert.equal(f.source('gallery-rail-region').getAttr('region'),'left');
    assert.equal(f.source('gallery-navigation-button').getAttr('width'),'var(--gallery-control-size,36px)');
    assert.equal(f.state.getItem('menu'),true,'rotation within the narrow layout keeps the current panel');
    assert.equal(f.source('index-sidebar').getAttr('width'),'260px');
    assert.equal(f.source('gallery-center').getAttr('hidden'),false,'navigation leaves the example visible when both fit');
    Object.assign(window,{innerWidth:600,innerHeight:390});
    window.dispatchEvent(new window.Event('resize'));
    assert.equal(f.source('index-sidebar').getAttr('width'),'100%');
    assert.equal(f.source('gallery-center').getAttr('hidden'),true,'small screens retain the single-panel view');
    Object.assign(window,{innerWidth:768,innerHeight:1024});
    window.dispatchEvent(new window.Event('resize'));
    assert.equal(f.source('gallery-rail-region').getAttr('region'),'bottom');
    assert.equal(f.source('index-sidebar').getAttr('width'),'260px','portrait tablets also keep navigation bounded');
    assert.equal(f.source('gallery-center').getAttr('hidden'),false);

    change(f,'gallery-toolbar-position','bottom');
    assert.equal(f.source('gallery-rail-region').getAttr('region'),'bottom');
    f.media.matches=false;Object.assign(window,{innerWidth:1280,innerHeight:850});
    window.dispatchEvent(new window.Event('resize'));
    assert.equal(f.source('gallery-rail-region').getAttr('region'),'bottom','explicit Bottom overrides desktop width');
    change(f,'gallery-toolbar-position','left');
    assert.equal(f.source('gallery-rail-region').getAttr('region'),'left');
    assert.equal(f.source('gallery-navigation-button').getAttr('width'),'var(--gallery-control-size,36px)');
    change(f,'gallery-toolbar-position','auto');
    f.media.matches=true;Object.assign(window,{innerWidth:768,innerHeight:768});
    window.dispatchEvent(new window.Event('resize'));
    assert.equal(f.source('gallery-rail-region').getAttr('region'),'bottom','square narrow windows use Bottom');
    change(f,'gallery-toolbar-position','left');
    assert.equal(f.get('gallery-rail'),rail,'the toolbar is never recreated');
    f.behavior.dispose();
    f.state.setItem('toolbarPosition','bottom');
    window.dispatchEvent(new window.Event('resize'));
    assert.equal(f.source('gallery-rail-region').getAttr('region'),'left','preference and resize listeners are released');
});


test('native gallery defaults to Mela but keeps an explicit saved appearance', {timeout: galleryFixtureTimeout}, async t => {
    const native = window => {window.Capacitor = {isNativePlatform:()=>true, getPlatform:()=> 'ios'};};
    const f = await setup(t, undefined, native);
    assert.equal(f.state.getItem('appearance'), 'mela');
    const g = await setup(t, undefined, window => {
        native(window);
        window.localStorage.setItem('gramlot.gallery.preferences:/py/index', JSON.stringify({appearance:'mimi'}));
    });
    assert.equal(g.state.getItem('appearance'), 'mimi');
});


test('load indicator follows the active tab across background replies, closing and reopening', {timeout: galleryFixtureTimeout}, async t => {
    const f = await setup(t);
    const call = f.transport.call;
    const requests = [];
    f.transport.call = async text => {
        if (fromTytx(text).name === 'index_panel') {
            await new Promise((resolve, reject) => requests.push({resolve, reject}));
        }
        return call(text);
    };
    const indicator = () => f.get('gallery-load-status').textContent;
    const close = key => {
        const entry = f.root._internal.indexContext.entries.get(key);
        entry.pane.parentBag.popNode(entry.pane.label);
    };
    f.navigation('e01').click(); f.navigation('e02').click();
    assert.equal(indicator(), 'Loading page…');
    requests[0].resolve(); await settle();
    assert.equal(f.state.getItem('active'), 'e02');
    assert.equal(indicator(), 'Loading page…', 'a background completion does not hide the active spinner');
    f.tab('index-pages', 'e01').click();
    assert.equal(indicator(), '');
    f.tab('index-pages', 'e02').click();
    assert.equal(indicator(), 'Loading page…', 'selecting a pending tab restores its indicator');
    close('e02');
    assert.equal(indicator(), '');
    f.navigation('e02').click();
    assert.equal(indicator(), 'Loading page…');
    requests[1].reject(Error('Old attempt failed')); await settle();
    assert.equal(indicator(), 'Loading page…');
    assert.equal(f.document.querySelector('[role=alert]'), null);
    requests[2].resolve(); await settle();
    assert.equal(indicator(), '');
    assert.equal(f.state.getItem('active'), 'e02');
});

test('a background load failure does not replace the active loading indicator', {timeout: galleryFixtureTimeout}, async t => {
    const f = await setup(t);
    const call = f.transport.call;
    const requests = [];
    f.transport.call = async text => {
        if (fromTytx(text).name === 'index_panel') await new Promise((resolve, reject) => requests.push({resolve, reject}));
        return call(text);
    };
    f.navigation('e01').click(); f.navigation('e02').click();
    requests[0].reject(Error('Background connection failed')); await settle();
    assert.equal(f.state.getItem('active'), 'e02');
    assert.equal(f.get('gallery-load-status').textContent, 'Loading page…');
    requests[1].resolve(); await settle();
    assert.equal(f.get('gallery-load-status').textContent, '');
});


test('Features is the final navigation page and retains an opened lesson when switching back', {timeout: galleryFixtureTimeout}, async t => {
    const f = await setup(t, undefined, undefined, {fullFeatureIndex:true});
    const catalog = JSON.parse(readFileSync(new URL('../src/gramlot_examples/gallery/features.json', import.meta.url)));
    const lessons = new Set(['e01','e02','c01']);
    const expected = catalog.flatMap(group => group.features
        .filter(feature => feature.examples.some(key => lessons.has(key))).map(feature => feature.id)).sort();
    const mounted = [...f.get('feature-details').querySelectorAll('article.feature-card')].map(card => card.id.slice('feature-'.length)).sort();
    assert.deepEqual(mounted, expected);
    assert.equal(f.state.getItem('navigation').getNodes().at(-1).label, 'features');
    assert.equal(f.get('gallery-features-button'), null);
    f.navigation('e01').click(); await settle();
    const frame = f.get('frame-e01');
    frame.contentWindow.draft = 'Retain me';
    f.navigation('features').click(); await settle();
    assert.equal(f.state.getItem('featuresOpen'), true);
    assert.equal(f.get('gallery-features').hidden, false);
    assert.equal(f.get('index-pages').hidden, true);
    f.navigation('e01').click(); await settle();
    assert.equal(f.state.getItem('featuresOpen'), false);
    assert.equal(f.get('frame-e01'), frame);
    assert.equal(frame.contentWindow.draft, 'Retain me');
});


test('tool entries occupy the gallery panel without teaching chrome', () => {
    const page = new NodeGalleryPage();
    // No lesson of the catalogue is a tool: the visual editor lesson is not catalogued.
    const entry = {key: 'visual_source', title: 'Visual editor', presentation: 'tool'};
    const builder = new GramlotBuilder(null, {collections:[inputs, layout, tree]});
    page.examplePanel(builder.root, entry);
    const nodes = builder.source.getNodes();
    assert.equal(nodes.length, 1);
    assert.equal(nodes[0].nodeTag, 'iframe');
    assert.equal(nodes[0].getAttr('class'), 'gallery-tool');
    assert.equal(nodes[0].getAttr('id'), 'frame-visual_source');
    assert.equal(nodes[0].getAttr('height'), '100%');
});


test('lesson view follows navigation by default and stays independent when disabled', {timeout: galleryFixtureTimeout}, async t => {
    const f = await setup(t);
    assert.equal(f.state.getItem('keepLessonView'), true);
    f.navigation('e01').click(); await settle();
    f.tab('preview-e01', 'Code').click(); await settle();
    assert.equal(f.state.getItem('lessonView'), 'code');
    f.navigation('e02').click(); await settle();
    assert.equal(f.state.getItem('lessonViews.e02'), 'code');
    f.tab('preview-e02', 'Explanation').click(); await settle();
    f.tab('index-pages', 'e01').click(); await settle();
    assert.equal(f.state.getItem('lessonViews.e01'), 'explanation');
    f.state.setItem('keepLessonView', false);
    f.tab('preview-e01', 'Example').click(); await settle();
    f.tab('index-pages', 'e02').click(); await settle();
    assert.equal(f.state.getItem('lessonViews.e02'), 'explanation');
    f.tab('index-pages', 'e01').click(); await settle();
    assert.equal(f.state.getItem('lessonViews.e01'), 'example');
    assert.equal(f.document.defaultView.localStorage.getItem('gramlot.gallery.settings:/py/index:keepLessonView'), 'false');
    f.tab('index-pages', 'e02').click(); await settle();
    f.state.setItem('keepLessonView', true);
    f.tab('index-pages', 'e01').click(); await settle();
    assert.equal(f.state.getItem('lessonViews.e01'), 'explanation', 'enabling follows the currently displayed view');
    f.behavior.dispose(); f.app.dispose();
});


test('a fresh gallery opens lessons in one frame by default', {timeout: galleryFixtureTimeout}, async t => {
    const f = await setup(t, undefined, window => window.localStorage.removeItem('gramlot.gallery.settings:/py/index:multipage'));
    assert.equal(f.state.getItem('multipage'), false);
    f.navigation('e01').click(); await settle();
    const frame = f.get('frame-single');
    assert.ok(frame);
    f.navigation('e02').click(); await settle();
    assert.equal(f.get('frame-single'), frame);
    assert.equal(frame.getAttribute('src'), 'e02');
});

test('single-page mode reuses the lesson shell and iframe and can return to multipage', {timeout: galleryFixtureTimeout}, async t => {
    const f = await setup(t);
    f.navigation('e01').click(); await settle();
    f.tab('preview-e01', 'Code').click(); await settle();
    f.state.setItem('multipage', false); await settle(); await settle();
    const frame=f.get('frame-single'), preview=f.get('preview-single');
    assert.ok(frame);
    assert.equal(f.state.getItem('lessonViews.single'), 'code');
    assert.equal(frame.getAttribute('src'), 'e01');
    f.navigation('e02').click(); await settle(); await settle();
    assert.equal(f.get('frame-single'), frame);
    assert.equal(f.get('preview-single'), preview);
    assert.equal(frame.getAttribute('src'), 'e02');
    assert.equal(f.get('index-pages').querySelectorAll('iframe').length, 0);
    assert.equal(f.root._internal.indexContext.entries.size, 1);
    f.visible('description-single'); f.visible('codepane-single'); await settle();
    assert.ok(f.calls.some(call => call.name==='lesson' && call.key==='e02'));
    f.state.setItem('multipage', true); await settle(); await settle();
    assert.equal(f.get('frame-single'), null);
    assert.ok(f.get('frame-e02'));
    f.navigation('e01').click(); await settle();
    assert.equal(f.root._internal.indexContext.entries.size, 2);
});


test('single-page ignores an old Code response after switching lessons', {timeout: galleryFixtureTimeout}, async t => {
    const f = await setup(t);
    f.state.setItem('multipage', false);
    f.navigation('e01').click(); await settle(); await settle();
    const call=f.transport.call.bind(f.transport); let release;
    f.transport.call=async text=>{
        const request=fromTytx(text);
        if(request.name==='lesson' && request.params.key==='e01' && request.params.view==='code')
            await new Promise(resolve=>{release=resolve;});
        return call(text);
    };
    f.tab('preview-single','Code').click();f.visible('codepane-single');await settle();
    assert.equal(typeof release,'function');
    f.navigation('e02').click();await settle();await settle();
    f.visible('codepane-single');await settle();
    assert.ok(f.get('code-e02'));
    release();await settle();await settle();
    assert.ok(f.get('code-e02'));
    assert.equal(f.get('code-e01'),null);
});

test('gallery modules reach galleryIndex by address after the branch is replaced', {timeout: galleryFixtureTimeout}, async t => {
    const f = await setup(t);
    f.navigation('e01').click(); await settle();
    const data = f.app.data;
    const storage = f.document.defaultView.localStorage;
    // Restore, server reload or an inspector write replace the whole branch with equal content.
    const replaced = data.getItem('galleryIndex').deepcopy();
    data.setItem('galleryIndex', replaced);
    await settle();
    assert.equal(data.getItem('galleryIndex'), replaced);
    // UI to Data to module: a settings control writes the new branch and the settings module follows it.
    change(f, 'gallery-label-position', 'L');
    assert.equal(replaced.getItem('labelPosition'), 'L');
    assert.equal(storage.getItem('gramlot.gallery.settings:/py/index'), 'L');
    change(f, 'index-theme', 'dark');
    assert.equal(replaced.getItem('theme'), 'dark');
    assert.equal(f.document.documentElement.getAttribute('data-theme'), 'dark');
    // Module to Data to UI: a selection makes the modules write the new branch, and the UI follows it.
    f.navigation('e02').click(); await settle();
    assert.equal(replaced.getItem('active'), 'e02');
    assert.equal(replaced.getItem('lessonKey'), 'e02');
    assert.equal(replaced.getItem('featuresOpen'), false);
    assert.equal(f.get('index-pages').hidden, false);
    // Data to module: a Data write in the new branch switches the presentation mode.
    data.setItem('galleryIndex.multipage', false); await settle(); await settle();
    assert.equal(storage.getItem('gramlot.gallery.settings:/py/index:multipage'), 'false');
    assert.ok(f.get('frame-single'));
    assert.equal(f.get('frame-single').getAttribute('src'), 'e02');
    assert.equal(f.get('index-pages').hidden, true);
    assert.equal(f.get('gallery-single').hidden, false);
});

test('System monitor on JavaScript shows its own page and offers the Python and Rust sources', () => {
    const pkg = new URL('../src/gramlot_examples/', import.meta.url);
    const catalogs = JSON.parse(readFileSync(new URL('advanced_gallery/catalogs.json', pkg))).map(
        pair => pair.map(path => fileURLToPath(new URL(path, pkg))));
    class Advanced extends NodeGalleryPage { static catalogs = catalogs; }
    const page = new Advanced();
    const lesson = page.galleryItem('system-monitor-01');
    assert.deepEqual(lesson.otherSources.map(version => version.language), ['Python', 'Rust']);
    const tabs = new GramlotBuilder(null, {collections:[layout.toDocument(), editors.toDocument()]});
    page.codePanel(tabs.root, lesson);
    assert.equal(tabs.source.getNodeByAttr('id', 'code-panel-system-monitor-01').attr.pageName, 'javascript');
    assert.match(tabs.source.getNodeByAttr('id', 'code-system-monitor-01').attr.value, /SystemSampler/);
});
