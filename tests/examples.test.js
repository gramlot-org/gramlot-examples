import {registerCollectionModules} from '../scripts/register-collection-modules.mjs';
import menuCommands from '../src/gramlot_examples/collections/menu_trial/assets/index.js';
import {buildGallery} from '../src/gramlot_examples/index.js';
import {galleryApplicationClass} from '../src/gramlot_examples/gallery/gallery-application.js';
import assert from 'node:assert/strict';
import {existsSync, readdirSync, readFileSync} from 'node:fs';
import test, {after} from 'node:test';
import {createRequire} from 'node:module';
import {fileURLToPath, pathToFileURL} from 'node:url';
import {JSDOM, VirtualConsole} from 'jsdom';

// The core as the example pages resolve it (`node_modules/@gramlot/gramlot`, installed from npm).
const fromExamples = createRequire(new URL('../package.json', import.meta.url));
const {Gramlot} = await import(pathToFileURL(fromExamples.resolve('@gramlot/gramlot')).href);
const {GramlotFileServer} = await import(pathToFileURL(fromExamples.resolve('@gramlot/gramlot/server')).href);
const {collectionAssets} = await import('@gramlot/gramlot/server');
const assets = collectionAssets();
const standard = new GramlotFileServer('.').collections;
await registerCollectionModules(Object.fromEntries(standard.map(({name,module}) => [
    '@gramlot/collections/'+name, assets.find(item => item.url === module).file.href])));
const browserCollections = await Promise.all(assets.map(async ({file}) => (await import(file.href)).default));

const {families} = JSON.parse(readFileSync(new URL('../src/gramlot_examples/catalog.json', import.meta.url), 'utf8'));
const folder = key => new URL(`../src/gramlot_examples/pages/${families.find(f => f.key === key).folder}/`, import.meta.url);

// The site of the gallery. A lesson gets its start data from the gallery application: the core does not
// load `foo_data.tytx`.
const {Application, createSite} = await import('@gramlot/gramlot-js-server/node');
// The site sorts its applications: a test selects one by its code.
const site = await createSite([['gallery', 'pages'], ['chart_gallery', 'chart_gallery/pages']].map(([code, pages]) => ({code,
    appClass: galleryApplicationClass(Application),
    pages: fileURLToPath(new URL(`../src/gramlot_examples/${pages}/`, import.meta.url))})));
after(() => site.shutdown());
// The browser file of GalleryPage: the proxy `gramlot.gallery`.
const galleryPageFile = new URL('../src/gramlot_examples/gallery/gallery_page.js', import.meta.url).href;

/**
 * Mount one JavaScript example as its server would: the server of the gallery application answers
 * the request envelopes (`main` and the endpoints), the module's Logic, when it has one, is registered as the root group.
 */
async function mount(t, family, example, {hold = null, application = 'gallery'} = {}) {
    const errors = [];
    const virtualConsole = new VirtualConsole();
    virtualConsole.on('jsdomError', error => errors.push(error));
    const dom = new JSDOM('<main id="gramlot-root"></main>', {url: `https://gallery.test/js/${example.key}?wrapper=data`,
        virtualConsole, pretendToBeVisual:true});
    // JSDOM does not implement the media query listener used by the chart theme.
    dom.window.matchMedia = () => new dom.window.EventTarget();
    // JSDOM has no layout. Only the test that displays an iframe supplies its size.
    const observers = new Set();
    dom.window.ResizeObserver = class {
        targets = new Set();
        constructor(callback) { this.callback = callback; }
        observe(element) { this.targets.add(element); observers.add(this); }
        unobserve(element) { this.targets.delete(element); if (!this.targets.size) observers.delete(this); }
        disconnect() { this.targets.clear(); observers.delete(this); }
    };
    function resize(target, width, height) {
        for (const observer of observers) {
            if (observer.targets.has(target)) observer.callback([{target, contentRect: {width, height}}]);
        }
    }
    if (family.key === 'editors') {
        // CodeMirror reads these globals even when mounted into another document.
        const {window} = dom;
        const names = ['window','document','MutationObserver','Window','HTMLElement','Node','getComputedStyle','customElements'];
        const previous = new Map(names.map(name => [name, Object.getOwnPropertyDescriptor(globalThis, name)]));
        for (const name of names) globalThis[name] = window[name];
        window.Range.prototype.getClientRects = () => [];
        window.Range.prototype.getBoundingClientRect = () => new window.DOMRect();
        t.after(() => {
            window.close();
            for (const [name, original] of previous) {
                if (original) Object.defineProperty(globalThis, name, original);
                else delete globalThis[name];
            }
        });
    }
    Object.defineProperty(dom.window.document, 'fonts', {value:new dom.window.EventTarget()});
    dom.window.HTMLElement.prototype.scrollIntoView = function () {};
    // jsdom has no native popover API; real positioning is covered in browser checks.
    dom.window.HTMLElement.prototype.showPopover = function () {};
    dom.window.HTMLElement.prototype.hidePopover = function () {};
    // Floating windows use the native non-modal dialog API (absent in JSDOM).
    dom.window.HTMLDialogElement.prototype.show = function () { this.open = true; };
    dom.window.HTMLDialogElement.prototype.showModal = function () { this.open = true; };
    dom.window.HTMLDialogElement.prototype.close = function () { this.open = false; };
    // A Logic module runs in the Node global scope; browsers give it localStorage as a global.
    globalThis.localStorage = dom.window.localStorage;

    const server = site.applications.find(({code}) => code === application).gramlotServer;
    const {pageId} = await server.registerPage(`/${family.folder}/${example.folder}`);
    const calls = [];
    // `hold(request)` true keeps the answer of that request until `release()`, to observe a request in flight.
    const held = [];
    const transport = {call(text) {
        const request = JSON.parse(text);
        calls.push(request);
        if (!hold?.(request)) return server.call(text);
        return new Promise(resolve => held.push(() => resolve(server.call(text))));
    }, close() {}, dispose() {}};
    const app = new Gramlot({document: dom.window.document, pageId, transport, collections:[...browserCollections,menuCommands]});
    for (const collection of [...browserCollections, menuCommands]) collection.registerCommands(app);
    // The browser file of the lesson finds the global `gramlot`, as in the browser: it can call `gramlot.addProxy`.
    // Each mount imports the file again. A file that names no client method exports no Logic.
    globalThis.gramlot = app;
    const mountId = ++mounts;
    await import(`${galleryPageFile}?mount=${mountId}`);
    const {logic} = buildGallery().routes[example.key] ?? {};
    if (logic) {
        const {Logic} = await import(`${pathToFileURL(logic)}?mount=${mountId}`);
        if (Logic) app.src.logicRegistry.register(Logic, {group: null, resource: `/${example.key}.js`});
    }
    await app.start();
    const byId = id => dom.window.document.getElementById(id);
    const data = path => app.data.getItem(path);
    const edit = (id, value, type = 'change') => {
        byId(id).value = value;
        byId(id).dispatchEvent(new dom.window.Event(type, {bubbles: true}));
    };
    const editField = (id, value, type = 'change') => {
        const control = byId(id).control;
        control.value = value;
        control.dispatchEvent(new dom.window.Event('input', {bubbles: true}));
        if (type === 'change') control.dispatchEvent(new dom.window.Event('change', {bubbles: true}));
    };
    const selectChoice = async (id, caption) => {
        const field = byId(id);
        field.toggle.click();
        await tick();
        const options = field.choices.querySelectorAll('[role=option]');
        [...options].find(option => option.textContent === caption).click();
    };
    const click = (id, options = {}) => byId(id).dispatchEvent(new dom.window.MouseEvent('click',
        {bubbles: true, cancelable: true, ...options}));
    const release = () => held.splice(0).forEach(answer => answer());
    return {app, dom, window: dom.window, resize, byId, data, edit, editField, selectChoice, click, calls, errors, release};
}

let mounts = 0;
const tick = (ms = 0) => new Promise(resolve => setTimeout(resolve, ms));
// A Gramlot button ignores a new click for 200 ms after a click (gramlot-org/gramlot#192).
// Wait this time before a test clicks the same button again.
const BUTTON_GUARD_MS = 200;

async function checkWindowExample({dom, app, data}, tag, label) {
    const document = dom.window.document;
    const press = caption => [...document.querySelectorAll('gramlot-menu-line')]
        .find(button => button.entryCaption === caption).shadowRoot.querySelector('button').click();
    const status = document.querySelector('gramlot-group-box [role="status"]');
    assert.equal(data('workspace.clicks'), 0);
    assert.equal(status.textContent, 'Background clicks: 0');
    press('Background counter');
    assert.equal(data('workspace.clicks'), 1);
    assert.equal(status.textContent, 'Background clicks: 1');
    press(label);
    const window = document.querySelector(tag);
    const field = window.querySelector('gramlot-textbox');
    assert.equal(data('workspace.open'), true);
    app.data.setItem('workspace.title', 'Retained draft');
    assert.match(document.body.textContent, /Shared title: Retained draft/);
    app.data.setItem('workspace.open', false);
    press(label);
    assert.equal(window.querySelector('gramlot-textbox'), field);
    assert.equal(data('workspace.title'), 'Retained draft');
}

async function checkMenuEditor({dom, byId, app, data}) {
    byId('open-editor').shadowRoot.querySelector('button').click();
    assert.equal(data('editor.open'), true);
    assert.equal(byId('editor-window').querySelectorAll('[role="toolbar"]').length, 3);
    app.data.setItem('editor.draft.title', 'Saved through the toolbar');
    byId('editor-save').shadowRoot.querySelector('button').click();
    await tick();
    assert.equal(data('editor.saved.title'), 'Saved through the toolbar');
    assert.equal(data('editor.open'), false);
    await tick(BUTTON_GUARD_MS);
    byId('open-editor').shadowRoot.querySelector('button').click();
    app.data.setItem('editor.draft.title', 'Discard this draft');
    byId('editor-cancel').shadowRoot.querySelector('button').click();
    await tick();
    assert.equal(data('editor.saved.title'), 'Saved through the toolbar');
    assert.equal(data('editor.open'), false);
    assert.equal(data('editor.draft.title'), 'Saved through the toolbar');

    await tick(BUTTON_GUARD_MS);
    byId('open-editor').shadowRoot.querySelector('button').click();
    const title = byId('editor-title').control;
    title.value = '   ';
    title.dispatchEvent(new dom.window.Event('input', {bubbles:true}));
    title.dispatchEvent(new dom.window.Event('change', {bubbles:true}));
    await tick(BUTTON_GUARD_MS);
    byId('editor-save').shadowRoot.querySelector('button').click();
    await tick();
    assert.equal(data('editor.open'), true);
    assert.equal(data('editor.saved.title'), 'Saved through the toolbar');

    const window = byId('editor-window');
    window.shadowRoot.querySelector('[aria-label="Close window"]').click();
    await tick();
    assert.equal(data('editor.open'), false);
    assert.equal(data('editor.draft.title'), 'Saved through the toolbar');

    await tick(BUTTON_GUARD_MS);
    byId('open-editor').shadowRoot.querySelector('button').click();
    await tick();
    app.data.setItem('editor.draft.notes', 'Discard these notes');
    window.shadowRoot.querySelector('dialog').dispatchEvent(new dom.window.Event('cancel', {cancelable:true}));
    await tick();
    assert.equal(data('editor.open'), false);
    assert.equal(data('editor.draft.notes'), data('editor.saved.notes'));
}

// One behaviour of each page, checked on the JavaScript twin; the Python twin has the same Source.
function setGroupletField({byId, window}, id, value) {
    const input = byId(id).control;
    input.value = value;
    input.dispatchEvent(new window.Event('input', {bubbles: true}));
}
const CHECKS = {
    async 'grid-primary-supplier'({byId,data,app}) {
        await tick();
        const host=byId('primary-supplier');
        const radios=()=>[...host.shadowRoot.querySelectorAll('input[type=radio]')];
        const original=data('product.suppliers').toTytx();
        assert.deepEqual(radios().map(r=>r.checked),[false,true,false]);
        radios()[0].click();await tick();
        assert.equal(data('product.primary_supplier_id'),'SUP01');
        radios()[0].click();assert.equal(data('product.primary_supplier_id'),'SUP01');
        app.data.setItem('product.primary_supplier_id','SUP03');await tick();
        assert.deepEqual(radios().map(r=>r.checked),[false,false,true]);
        assert.equal(data('product.suppliers').toTytx(),original);
    },
    async 'grid-column-filters'({byId, data, dom}) {
        await tick();
        const host=byId('column-facets'), shadow=host.shadowRoot;
        const original=data('sample.customers').toTytx();
        const rows=()=>shadow.querySelectorAll('tr[data-row]').length;
        shadow.querySelector('.column-filter[data-field="city"]').click();await tick();
        const inner=host.querySelector('gramlot-grid');
        const choices=()=>[...inner.shadowRoot.querySelectorAll('tr[data-row]')];
        const choose=text=>choices().find(row=>row.querySelector('td[data-field="caption"]').textContent===text).querySelector('input').click();
        const action=text=>[...host.querySelectorAll('gramlot-menu-line')].find(item=>item.control.getAttribute('aria-label')===text).control.click();
        action('None');await tick();assert.equal(rows(),0);
        choose('Milan');choose('Turin');await tick();assert.equal(rows(),4);
        const search=host.querySelector('gramlot-search-box').shadowRoot.querySelector('input');
        search.value='Mil';search.dispatchEvent(new dom.window.Event('input',{bubbles:true}));await tick(120);
        assert.equal(choices().length,1);assert.equal(rows(),4);
        search.value='';search.dispatchEvent(new dom.window.Event('input',{bubbles:true}));await tick(120);
        search.dispatchEvent(new dom.window.KeyboardEvent('keydown',{key:'Escape',bubbles:true}));
        shadow.querySelector('.column-filter[data-field="category"]').click();await tick();
        assert.equal(host.querySelector('gramlot-grid'),inner);
        action('None');choose('Retailer');await tick();assert.equal(rows(),2);
        search.dispatchEvent(new dom.window.KeyboardEvent('keydown',{key:'Escape',bubbles:true}));
        shadow.querySelector('.column-filter[data-field="city"]').click();await tick();
        const counts=Object.fromEntries(choices().map(row=>[row.querySelector('td[data-field="caption"]').textContent,row.querySelector('td[data-field="count"]').textContent]));
        assert.deepEqual(counts,{Milan:'1',Turin:'1',Rome:'0',Empty:'1'});
        action('Reset');await tick();assert.equal(rows(),3);
        search.dispatchEvent(new dom.window.KeyboardEvent('keydown',{key:'Escape',bubbles:true}));
        const command=text=>[...dom.window.document.querySelectorAll('gramlot-button')].find(button=>button.textContent===text).control.click();
        command('John and Fred');await tick();assert.equal(rows(),1);
        command('All');await tick();assert.equal(rows(),3);
        shadow.querySelector('.column-filter[data-field="category"]').click();await tick();action('Reset');await tick();
        search.dispatchEvent(new dom.window.KeyboardEvent('keydown',{key:'Escape',bubbles:true}));
        shadow.querySelector('.column-filter[data-field="joined"]').click();await tick();
        const [from,to]=host.querySelectorAll('gramlot-date-text-box');
        const enter=async(control,text)=>{control.value=text;for(const type of ['input','change'])control.dispatchEvent(new dom.window.Event(type,{bubbles:true}));await Promise.resolve();await tick();};
        await enter(from.control,new Intl.DateTimeFormat(from.context().locale,{month:'long',year:'numeric',timeZone:'UTC'}).format(new Date('2026-03-01T00:00:00Z')));assert.equal(rows(),3,JSON.stringify({text:from.control.value,error:from.message.textContent,locale:from.context().locale,to:to.readControlValue(),alerts:[...host.querySelectorAll('[role=alert]')].map(n=>n.textContent)}));
        assert.equal(to.readControlValue().toISOString(),'2026-03-31T00:00:00.000Z');
        await enter(from.control,'invalid date');assert.equal(rows(),3);
        action('Reset');await tick();assert.equal(rows(),6);assert.equal(from.control.value,'');
        assert.equal(host.querySelector('gramlot-grid'),inner);
        assert.equal(data('sample.sets.john'),'C1,C2,C3');
        assert.equal(data('sample.customers').toTytx(),original);
    },
    async 'grid-check-sets'({byId, data, app, dom}) {
        await tick();
        const host = byId('customer-sets'), row = host.shadowRoot.querySelector('tbody tr');
        const before = data('sample.customers').toTytx();
        for (const button of dom.window.document.querySelectorAll('gramlot-button')) {
            if (button.textContent.startsWith('Add ')) button.control.click();
        }
        await tick();
        const check = name => host.shadowRoot.querySelector(`input[aria-label="${name}: C1"]`);
        check('John').click(); check('Fred').click(); await tick();
        assert.equal(data('sample.sets.john'), 'C1');
        assert.equal(data('sample.sets.fred'), 'C1');
        assert.equal(data('sample.sets.mark'), '');
        app.data.setItem('sample.sets.john', 'C2'); await tick();
        assert.equal(check('John').checked, false);
        assert.equal(check('Fred').checked, true);
        assert.equal(host.shadowRoot.querySelector('tbody tr'), row);
        assert.equal(data('sample.customers').toTytx(), before);
        const command = text => [...dom.window.document.querySelectorAll('gramlot-button')].find(button=>button.textContent===text).control.click();
        app.data.setItem('sample.sets.john','C1,C2');
        command('John and Fred'); await tick();
        assert.deepEqual([...host.shadowRoot.querySelectorAll('tr[data-row]')].map(row=>row.dataset.row),['r1']);
        command('John'); await tick();
        assert.equal(host.shadowRoot.querySelectorAll('tr[data-row]').length,2);
        const search = dom.window.document.querySelector('gramlot-search-box').shadowRoot.querySelector('input');
        search.value='Birch';search.dispatchEvent(new dom.window.Event('input'));
        await new Promise(resolve=>setTimeout(resolve,150));
        command('All');await tick();
        assert.deepEqual([...host.shadowRoot.querySelectorAll('tr[data-row]')].map(row=>row.dataset.row),['r2']);
        assert.equal(search.value,'Birch');
        assert.deepEqual([...host.shadowRoot.querySelectorAll('th[data-field]')].map(cell=>cell.dataset.field),['john','mark','fred','name']);
        assert.equal(data('sample.customers').toTytx(),before);
    },
    async l06({byId}) {
        await tick();
        const border = byId('events-border');
        assert.ok(border.shadowRoot.querySelector('.separator[data-side="bottom"]'));
    },
    async 'grid-05'({byId, data}) {
        await tick();
        const first = byId('grid-shared-first');
        const second = byId('grid-shared-second');
        const rows = host => [...host.shadowRoot.querySelectorAll('tbody tr')];
        const chair = host => rows(host).find(row => row.textContent.includes('Linen chair'));
        const originalOrder = data('sample.rows').getNodes().map(node => node.label);
        assert.equal(rows(first).length, 4);
        assert.equal(rows(second).length, 6);
        assert.ok(chair(first));
        assert.ok(chair(second));
        byId('shared-update').shadowRoot.querySelector('button').click();
        await tick();
        assert.ok(chair(first), 'the category view retains the shared row');
        assert.equal(chair(second), undefined, 'the quantity view removes it');
        assert.equal(rows(second).length, 5);
        assert.deepEqual(data('sample.rows').getNodes().map(node => node.label), originalOrder);
        assert.equal(byId('grid-shared-first'), first);
        assert.equal(byId('grid-shared-second'), second);
        await tick(BUTTON_GUARD_MS);
        byId('shared-update').shadowRoot.querySelector('button').click();
        await tick();
        assert.ok(chair(second), 'a shared update restores the row to the filtered view');
    },
    async 'grid-row-formulas'({data, app}) {
        await tick();
        const row = label => data('sample.rows').getNode(label).getAttr();
        // Compared to three decimals: this suite resolves the core through a link, so its decimal.js is not the one of the data.
        const value = (label, field) => Number(row(label)[field]).toFixed(3);
        assert.deepEqual(['total', 'tax', 'gross'].map(field => value('r1', field)), ['179.800', '39.556', '219.356']);
        app.data.setItem('sample.vat', 10); await tick();
        assert.equal(value('r1', 'gross'), '197.780', 'a change of the page VAT recalculates the chain');
        data('sample.rows').getNode('r1').setAttr({quantity: 1}); await tick();
        assert.equal(value('r1', 'total'), '89.900');
    },
    async 'grid-footer-totals'({data}) {
        await tick();
        assert.equal(Number(data('sample.totalize.total')), 1972.5);
        assert.equal(Number(data('sample.totalize.quantity')), 31);
    },
    async 'grid-numbering'({data, dom}) {
        await tick();
        const grid = dom.window.document.querySelector('gramlot-grid');
        const column = field => [...grid.shadowRoot.querySelectorAll(`tbody td[data-field="${field}"]`)].map(cell => cell.textContent);
        assert.deepEqual(column('position'), ['1', '2', '3', '4', '5', '6', '7', '8']);
        assert.equal(column('running').at(-1), '1972.50');
        assert.equal(Number(data('sample.rows').getNode('r1').getAttr('share')).toFixed(2), '9.12');
    },
    async 'grid-selection'({data, app, dom}) {
        await tick();
        const grid = dom.window.document.querySelector('gramlot-grid');
        const click = async (label, options = {}) => {
            grid.shadowRoot.querySelector(`tr[data-row="${label}"] td`).dispatchEvent(
                new dom.window.MouseEvent('click', {bubbles: true, composed: true, ...options}));
            await tick();
        };
        await click('r2'); await click('r4', {ctrlKey: true});
        assert.deepEqual([data('sample.id'), data('sample.keys'), data('sample.names'), data('sample.selectionLength')],
            ['r4', ['r2', 'r4'], 'Oak desk,Desk lamp', 2]);
        app.data.setItem('sample.mode', 'none'); await tick();
        assert.equal(data('sample.selectionLength'), 0);
    },
    async g06(ctx) {
        const {app, byId, data, click, calls} = ctx;
        await tick(); await tick(); await tick();
        const customer=byId('guide-customer'), delivery=byId('guide-delivery');
        const requests=calls.length;
        customer.docButton.click();
        await customer.docReady;
        assert.match(customer.docBody.textContent,/country prefix/);
        customer.docClose.click();
        setGroupletField(ctx,'guide-customer-contact','Sam Taylor');
        setGroupletField(ctx,'guide-address-city','Bath');
        delivery.docButton.click();
        await delivery.docReady;
        assert.match(delivery.docBody.textContent,/Sam Taylor/);
        assert.match(delivery.docBody.textContent,/Bath/);
        app.data.setItem('order.shipping.address.city','Leeds');
        assert.match(delivery.docBody.textContent,/Leeds/);
        delivery.docClose.click(); delivery.check.click(); delivery.collapseButton.click();
        delivery.docButton.click();
        assert.equal(delivery.controlBox.hidden,true);
        assert.equal(data('order.shipping.ui.checked'),true);
        assert.equal(calls.length,requests);
        app.data.setItem('order.showGuide',false);
        assert.equal(delivery.docButton.hidden,true);
        assert.equal(delivery.docButton.getAttribute('aria-expanded'),'false');
        app.data.setItem('order.showGuide',true);
        click('guide-reload'); await tick(); await tick(); await tick();
        assert.equal(byId('guide-delivery').controlBox.hidden,true);
        assert.equal(data('order.customer.contact'),'Sam Taylor');
        assert.equal(data('order.shipping.address.city'),'Leeds');
        byId('guide-delivery').docButton.click();
        await byId('guide-delivery').docReady;
        assert.match(byId('guide-delivery').docBody.textContent,/Leeds/);
    },
    async g05(ctx) {
        const {app, byId, data, window, click} = ctx;
        await tick(); await tick(); await tick();
        const card = byId('actions-delivery');
        card.openMenu(); byId('actions-morning').control.click();
        assert.match(data('order.shipping.instructions'), /Call 30 minutes/);
        card.check.click(); byId('actions-address').collapseButton.click();
        const answer = confirm => {
            const dialog = window.document.querySelector('dialog');
            assert.ok(dialog);
            if (confirm) dialog.querySelector('form').dispatchEvent(new window.Event('submit', {bubbles:true,cancelable:true}));
            else [...dialog.querySelectorAll('button')].find(b => b.textContent === 'Cancel').click();
        };
        let pending = card.cardActions.clear(); answer(false); await pending;
        assert.equal(data('order.shipping.address.city'), 'Bristol');
        pending = card.cardActions.clear(); answer(true); await pending;
        assert.equal(data('order.shipping.address.city'), null);
        assert.equal(data('order.shipping.contact'), null);
        assert.equal(data('order.shipping.ui.checked'), true);
        assert.equal(data('order.shipping.address.ui.closed'), true);
        assert.equal(data('order.shipping.tracking'), 'SHIP-1042-01');
        assert.equal(data('order.reference'), 'Order SO-1042 · Workshop lighting');
        assert.equal(data('order.billing.city'), 'London');
        app.data.setItem('order.invoiced', true);
        assert.equal(card.clearItem.disabled, true);
        assert.equal(byId('actions-address').clearItem.disabled, true);
        click('actions-reload'); await tick(); await tick(); await tick();
        assert.equal(byId('actions-delivery').actionsMenu.items.length, 3);
        assert.equal(data('order.shipping.address.city'), null);
        assert.equal(byId('actions-delivery').check.checked, true);
    },
    async g04(ctx) {
        const {byId, data, calls, click} = ctx;
        await tick(0); await tick(0); await tick(0);
        setGroupletField(ctx, 'order-customer-name', 'North Engineering Ltd');
        setGroupletField(ctx, 'order-shipping-city', 'Bath');
        setGroupletField(ctx, 'order-delivery-instructions', 'Use gate C.');
        assert.equal(byId('customer-card').heading.textContent, 'North Engineering Ltd');
        assert.equal(byId('order-city-summary').textContent, 'Bath');
        assert.equal(data('order.billing.city'), 'London');
        for (const id of ['customer-card', 'billing-card', 'delivery-card']) byId(id).check.click();
        assert.equal(byId('review-progress').textContent, '3 of 3 sections reviewed');
        byId('workshop-card').collapseButton.click();
        byId('delivery-card').collapseButton.click();
        assert.equal(data('order.shipping.ui.closed'), true);
        assert.equal(byId('fold-delivery').control.checked, true);
        const before = calls.length;
        byId('delivery-card').heading.click();
        assert.equal(byId('workshop-card').controlBox.hidden, true);
        byId('delivery-card').collapseButton.click();
        assert.equal(calls.length, before);
        click('reload-cards'); await tick(0); await tick(0); await tick(0);
        assert.equal(byId('order-revision').textContent, 'Order sections loaded · revision 2');
        assert.equal(byId('delivery-card').controlBox.hidden, true);
        assert.equal(byId('workshop-card').controlBox.hidden, true);
        assert.equal(byId('delivery-card').check.checked, true);
        assert.equal(byId('order-shipping-city').control.value, 'Bath');
        assert.equal(byId('order-delivery-instructions').control.value, 'Use gate C.');
        assert.equal(calls.filter(c => c.name === 'order_cards').length, 2);
        assert.equal(calls.filter(c => c.name === 'order_address_fields').length, 4);
    },
    async g01(ctx) {
        const {byId, selectChoice, calls} = ctx;
        await tick(0);
        setGroupletField(ctx, 'customer-email', 'purchasing@example.com');
        assert.equal(byId('customer-email-summary').textContent, 'purchasing@example.com');
        await selectChoice('customer-kind', 'Company'); await tick(0);
        setGroupletField(ctx, 'customer-company', 'North Engineering');
        await selectChoice('customer-kind', 'Private customer'); await tick(0);
        assert.equal(byId('customer-first_name').control.value, 'Ada');
        await selectChoice('customer-kind', 'Company'); await tick(0);
        assert.equal(byId('customer-company').control.value, 'North Engineering');
        assert.equal(byId('customer-email').control.value, 'purchasing@example.com');
        assert.deepEqual(calls.filter(c => c.name === 'customer_fields').map(c => c.params.kind), ['person', 'company', 'person', 'company']);
    },
    async g02(ctx) {
        const {byId, data, calls} = ctx;
        await tick(0);
        setGroupletField(ctx, 'shipping-city', 'Bath');
        setGroupletField(ctx, 'shipping-street', '7 Harbour Lane');
        assert.equal(byId('shipping-city-summary').textContent, 'Bath');
        assert.equal(byId('billing-city').control.value, 'London');
        assert.equal(data('order.billing.city'), 'London');
        assert.equal(data('order.shipping.city'), 'Bath');
        assert.equal(calls.filter(c => c.name === 'address_fields').length, 2);
    },
    async g03(ctx) {
        const {byId, click, data, calls} = ctx;
        await tick(0); await tick(0);
        setGroupletField(ctx, 'contact-name', 'Sam Taylor');
        setGroupletField(ctx, 'site-city', 'Bath');
        setGroupletField(ctx, 'site-instructions', 'Use gate C.');
        click('reload-site'); await tick(0); await tick(0);
        assert.equal(byId('site-revision').textContent, 'Section loaded · revision 2');
        assert.equal(byId('contact-name').control.value, 'Sam Taylor');
        assert.equal(byId('site-city').control.value, 'Bath');
        assert.equal(data('visit.site.instructions'), 'Use gate C.');
        assert.equal(calls.filter(c => c.name === 'contact_fields').length, 2);
        assert.equal(calls.filter(c => c.name === 'address_fields').length, 2);
    },
    'menu-10': checkMenuEditor,
    'menu-14': checkMenuEditor,
    dialog_window: ctx => checkWindowExample(ctx, 'gramlot-dialog', 'Open dialog'),
    floating_window: ctx => checkWindowExample(ctx, 'gramlot-floating-pane', 'Open floating'),
    async sieve({app, dom, byId, data}) {
        const press = name => byId(`sieve-${name}`).shadowRoot.querySelector('button').click();
        const grid = dom.window.document.querySelector('.sieve-grid');
        const originalCells = [...grid.children];
        assert.equal(originalCells.length, 100);
        assert.equal(data('sieve.cells.n1'), 'excluded');
        assert.equal(data('sieve.running'), false);
        assert.equal(data('sieve.interval'), 0);
        assert.equal(data('sieve.count'), 0);
        press('step');
        await tick();
        assert.equal(data('sieve.prime'), 2);
        assert.equal(data('sieve.cells.n2'), 'prime');
        press('step');
        await tick();
        assert.equal(data('sieve.cells.n4'), 'composite');
        assert.ok(originalCells[3].classList.contains('sieve-composite'));
        assert.equal(originalCells[3].getAttribute('aria-current'), 'step');
        app.data.setItem('sieve.delay', 0.05);
        press('start');
        assert.equal(data('sieve.interval'), 0.05);
        const beforePlay = data('sieve.steps');
        for (let i = 0; i < 30 && data('sieve.steps') === beforePlay; i++) await tick(20);
        assert.ok(data('sieve.steps') > beforePlay, 'the framework timer advances Data');
        press('pause');
        const pausedSteps = data('sieve.steps');
        await tick(120);
        assert.equal(data('sieve.steps'), pausedSteps);
        assert.equal(data('sieve.interval'), 0);
        press('start');
        press('reset');
        await tick(120);
        assert.equal(data('sieve.steps'), 0);
        assert.equal(data('sieve.running'), false);
        assert.equal(data('sieve.delay'), 0.05, 'reset preserves the UI speed');
        assert.equal(data('sieve.cells.n2'), 'pending');
        for (let i = 0; i < 200 && data('sieve.count') < 25; i++) { press('step'); await tick(); }
        press('start');
        for (let i = 0; i < 30 && !data('sieve.done'); i++) await tick(20);
        assert.equal(data('sieve.done'), true);
        const primes = Array.from({length: 100}, (_, i) => i + 1).filter(n => data(`sieve.cells.n${n}`) === 'prime');
        assert.deepEqual(primes, [2,3,5,7,11,13,17,19,23,29,31,37,41,43,47,53,59,61,67,71,73,79,83,89,97]);
        assert.equal(data('sieve.count'), 25);
        assert.equal(data('sieve.running'), false);
        assert.equal(byId('sieve-start').disabled, true);
        assert.equal(byId('sieve-step').disabled, true);
        assert.equal(byId('sieve-pause').disabled, true);
        for (const n of Array.from({length: 99}, (_, i) => i + 2).filter(n => !primes.includes(n))) {
            assert.equal(data(`sieve.cells.n${n}`), 'composite');
        }
        assert.deepEqual([...grid.children], originalCells, 'bindings preserve the existing grid nodes');
        press('reset');
        assert.equal(data('sieve.done'), false);
        assert.equal(byId('sieve-start').disabled, false);
        press('start');
        app.dispose();
        const disposedSteps = data('sieve.steps');
        await tick(120);
        assert.equal(data('sieve.steps'), disposedSteps, 'disposal stops the owned timer');
    },
    async color_maker({app, dom, data}) {
        assert.equal(data('maker.background.rgb'), 'rgb(242, 184, 110)');
        assert.equal(data('maker.ink.rgb'), 'rgb(49, 47, 78)');
        assert.equal(data('maker.shadow.rgb'), 'rgb(117, 79, 131)');
        const poster = dom.window.document.querySelector('.maker-poster');
        const panels = dom.window.document.querySelectorAll('.maker-panel');
        assert.equal(panels.length, 3);
        app.data.setItem('maker.background.red', 10);
        await tick();
        assert.equal(data('maker.background.rgb'), 'rgb(10, 184, 110)');
        assert.equal(poster.style.backgroundColor, 'rgb(10, 184, 110)');
        assert.equal(data('maker.ink.rgb'), 'rgb(49, 47, 78)');
        app.data.setItem('maker.ink.blue', 200);
        app.data.setItem('maker.shadow.green', 20);
        await tick();
        assert.equal(poster.style.color, 'rgb(49, 47, 200)');
        assert.match(dom.window.document.querySelector('.maker-shadow').style.boxShadow, /rgb\(117, 20, 131\)/);
        assert.equal(data('maker.background.rgb'), 'rgb(10, 184, 110)');
        assert.equal(data('maker.selected'), 'background');
        assert.equal(dom.window.document.querySelectorAll('.maker-selected').length, 1);
        const random = dom.window.document.querySelector('.maker-palette-bar gramlot-button').shadowRoot.querySelector('button');
        assert.equal(dom.window.document.querySelectorAll('.maker-palette-bar gramlot-button').length, 1);
        dom.window.document.querySelector('.maker-header gramlot-button').shadowRoot.querySelector('button').click();
        await tick();
        assert.equal(data('maker.paletteOpen'), true);
        const contexts = ['background', 'ink', 'shadow'];
        for (const [i, context] of contexts.entries()) {
            const others = contexts.filter(name => name !== context).map(name => [name, data(`maker.${name}.rgb`)]);
            for (const channel of ['red', 'green', 'blue']) app.data.setItem(`maker.${context}.${channel}`, -1);
            panels[i].dispatchEvent(new dom.window.MouseEvent('click', {bubbles: true}));
            await tick();
            assert.equal(data('maker.selected'), context);
            assert.ok(panels[i].classList.contains('maker-selected'));
            assert.equal(dom.window.document.querySelectorAll('.maker-selected').length, 1);
            random.click();
            await tick();
            for (const channel of ['red', 'green', 'blue']) {
                const value = data(`maker.${context}.${channel}`);
                assert.ok(Number.isInteger(value) && value >= 0 && value <= 255);
            }
            for (const [name, rgb] of others) assert.equal(data(`maker.${name}.rgb`), rgb);
        }
    },
    async b12({byId, data, app, editField, click}) {
        assert.equal(byId('customer-name').control.value, 'Ada Lovelace');
        assert.equal(byId('draft-name').control.value, '');
        assert.equal(byId('draft-city').control.value, '');
        editField('draft-name', 'Manual draft', 'input');
        assert.equal(byId('draft-preview').textContent, 'Manual draft');
        assert.equal(data('customer.name'), 'Ada Lovelace');
        click('fill-sample');
        assert.equal(byId('draft-name').control.value, 'Ada Lovelace');
        assert.equal(byId('draft-city').control.value, '', 'the second field waits');
        await tick(350);
        assert.equal(byId('draft-city').control.value, 'London');
        assert.notEqual(data('draft'), data('customer'));
        assert.equal(data('draft.credit').toString(), '1250.5');
        assert.equal(app.data.getNode('draft.name').getAttr('caption'), 'Customer name');
        editField('draft-name', 'Grace', 'input');
        assert.equal(data('customer.name'), 'Ada Lovelace');
        click('clear-draft');
        assert.equal(byId('draft-name').control.value, '');
        assert.equal(byId('draft-city').control.value, '');
        click('fill-sample');
        assert.equal(byId('draft-preview').textContent, 'Ada Lovelace');
        click('clear-draft');
        await tick(350);
        assert.equal(byId('draft-city').control.value, '', 'Clear cancels the pending field');
        click('fill-sample');
        await tick(100);
        app.data.setItem('customer.city', 'Paris');
        click('fill-sample');
        await tick(220);
        assert.equal(byId('draft-city').control.value, '', 'a new Play restarts the pause');
        app.data.setItem('customer.city', 'Rome');
        await tick(130);
        assert.equal(byId('draft-city').control.value, 'Paris', 'Play uses its own snapshot');
        assert.equal(data('ui.playSample'), null);
    },
    async w29({byId, data, window}) {
        const row = (id, path) => byId(id).shadowRoot.querySelector(`[data-path="${path}"] > .row`);
        const values = new Map();
        const transfer = {dropEffect: 'none', effectAllowed: 'all', clearData: () => values.clear(),
            setData: (type, value) => values.set(type, value), setDragImage() {}};
        const send = (type, id, path) => {
            const event = new window.Event(type, {bubbles: true, composed: true, cancelable: true});
            Object.defineProperty(event, 'dataTransfer', {value: transfer});
            row(id, path).dispatchEvent(event);
        };
        send('dragstart', 'drag-documents', 'brief');
        assert.ok(values.has('app/document'));
        send('dragover', 'drop-folders', 'inbox');
        assert.equal(transfer.dropEffect, 'copy');
        assert.ok(row('drop-folders', 'inbox').classList.contains('canBeDropped'));
        send('drop', 'drop-folders', 'inbox'); await tick();
        send('dragend', 'drag-documents', 'brief'); await tick();
        assert.equal(data('treeDrag.folders.inbox.brief'), 'Project brief');
        assert.equal(data('treeDrag.documents.brief'), 'Project brief');
        assert.equal(byId('last-drop').textContent, 'Copied Project brief to Inbox');
        assert.equal(byId('last-drag-end').textContent, 'Browser gesture: copy');
        row('drop-folders', 'inbox').querySelector('button').click(); await tick();
        assert.equal(row('drop-folders', 'inbox.brief').querySelector('.caption').textContent, 'Project brief');
        send('dragstart', 'drag-documents', 'notes');
        send('dragover', 'drop-folders', 'archive');
        assert.equal(transfer.dropEffect, 'none');
        assert.ok(row('drop-folders', 'archive').classList.contains('cannotBeDropped'));
        send('drop', 'drop-folders', 'archive');
        send('dragend', 'drag-documents', 'notes'); await tick();
        assert.equal(data('treeDrag.folders.archive').getNodes().length, 0);
        assert.equal(byId('last-drag-end').textContent, 'Browser gesture: none');
        assert.equal(byId('drop-folders').shadowRoot.querySelector('.cannotBeDropped'), null);
    },
    async w27({byId, data}) {
        const row = path => byId('styled-tree').shadowRoot.querySelector(`[data-path="${path}"]`);
        row('documents').querySelector('button').click();
        assert.ok(row('documents').querySelector('.caption').classList.contains('caption-open'));
        row('documents.notes').querySelector('.row').click(); await tick();
        assert.equal(data('treeStyle.selection'), 'documents.notes');
        assert.ok(row('documents.notes').classList.contains('attention-node'));
        assert.ok(row('documents.notes').querySelector('.caption').classList.contains('caption-selected'));
        byId('styled-rename').click(); await tick();
        assert.equal(row('documents.notes').querySelector('.caption').textContent, 'Updated notes');
    },
    async w28({byId, data}) {
        const row = path => byId('rich-callback-tree').shadowRoot.querySelector(`[data-path="${path}"]`);
        assert.equal(row('documents').querySelector('.caption strong').textContent, 'Documents');
        assert.ok(row('starred').querySelector('.icon').classList.contains('favorite-icon'));
        row('documents').querySelector('button').click();
        assert.match(row('documents').querySelector('.caption').textContent, /open/);
        row('documents.notes').querySelector('.row').click(); await tick();
        assert.equal(data('treeLabels.selection'), 'documents.notes');
        byId('toggle-rich').click(); await tick();
        assert.equal(row('documents').querySelector('.caption strong'), null);
        assert.equal(row('documents').querySelector('.caption').textContent, 'Documents');
    },
    async w26({app, byId, data, calls}) {
        const host = byId('example-tree');
        const row = path => host.shadowRoot.querySelector(`[data-path="${path}"]`);
        assert.ok(app.data.getNode('treeDemo.nodes.catalog.books'));
        assert.equal(calls.filter(call => call.name === 'catalog_children').length, 0);
        byId('tree-select-notes').click(); await tick();
        assert.equal(data('treeDemo.selection'), 'documents.notes');
        assert.equal(row('documents').getAttribute('aria-expanded'), 'true');
        byId('tree-rename').click(); await tick();
        assert.equal(row('documents.notes').querySelector('.caption').textContent, 'Meeting notes');
        row('catalog').querySelector('button').click(); await tick(); await tick();
        assert.ok(row('catalog.books'));
        assert.equal(calls.filter(call => call.name === 'catalog_children').length, 0);
        row('catalog').querySelector('button').click();
        row('catalog').querySelector('button').click(); await tick();
        assert.equal(calls.filter(call => call.name === 'catalog_children').length, 0);
    },
    async w25({byId, data: pageData, window}) {
        const data = path => pageData('profile.' + path);
        const edit = (id, value) => {
            const input = byId(id).control; input.value = value;
            for (const type of ['input', 'change']) input.dispatchEvent(new window.Event(type, {bubbles:true}));
        };
        edit('code','abc'); assert.equal(data('code'),'ABC');
        edit('code','123'); assert.equal(data('code'),'ABC');
        edit('email','invalid'); assert.equal(data('email'),'invalid');
        edit('nickname','admin'); assert.equal(data('nickname'),'Ada');
        edit('nickname','Eve'); assert.equal(data('validation_status'),'Accepted: Eve');
        edit('remote-name','taken'); await tick(30); assert.equal(data('remote_name'),'AVAILABLE');
        edit('remote-name','new'); await tick(30); assert.equal(data('remote_name'),'NEW');
    },
    async w08({byId, data, window}) {
        const key = (pad, type, name) => pad.dispatchEvent(new window.KeyboardEvent(type, {key: name, bubbles: true}));
        const coordinates = name => ['x', 'y'].map(axis => data(`sliders.${name}.${axis}`));
        key(byId('plane').control, 'keydown', 'ArrowRight');
        key(byId('plane').control, 'keyup', 'ArrowRight');
        assert.deepEqual(coordinates('point'), [0.1, 0], 'the 2D slider keeps its point');
        // JSDOM has no Web Animations: the finished state stands for the end of the return.
        const returns = [];
        const pad = byId('stick').control;
        pad.animate = (frames, options) => {
            returns.push(options);
            return {playState: 'finished', effect: {getComputedTiming: () => ({progress: 1})}, cancel() {}};
        };
        key(pad, 'keydown', 'ArrowUp');
        assert.deepEqual(coordinates('stick'), [0, 0.1]);
        key(pad, 'keyup', 'ArrowUp');
        await tick(50);
        assert.deepEqual(coordinates('stick'), [0, 0], 'the joystick returns to the center');
        assert.deepEqual([returns[0].duration, returns[0].easing], [1000 * 0.1 / data('sliders.speed'), 'ease-out']);
        byId('locked').control.click();
        key(byId('plane').control, 'keydown', 'ArrowRight');
        assert.deepEqual(coordinates('point'), [0.1, 0], 'a disabled slider does not write');
        const curve = [...window.document.querySelectorAll('gramlot-filtering-select')].at(-1);
        assert.deepEqual([data('sliders.easing'), curve.control.value], ['ease-out', 'Ease out']);
        curve.toggle.click();
        await tick();
        const option = [...curve.choices.querySelectorAll('[role=option]')].find(item => item.textContent === 'Ease in and out');
        option.click();
        await tick();
        assert.deepEqual([data('sliders.easing'), curve.control.value], ['ease-in-out', 'Ease in and out']);
    },
    w18({byId, data, window}) {
        const name=byId('name'), input=name.control;
        input.value='A'; input.dispatchEvent(new window.Event('change',{bubbles:true}));
        assert.equal(data('name'),'Ada'); assert.equal(name.message.hidden,false);
        input.value='Grace'; input.dispatchEvent(new window.Event('change',{bubbles:true}));
        assert.equal(data('name'),'Grace'); assert.equal(name.message.hidden,true);
    },
    async w16({byId, data, app, window}) {
        const box=(id,code)=>byId(id).control.querySelector(`input[value="${code}"]`);
        assert.equal(data('cities'),'MI,TO,CO');
        box('channels','PV').click(); assert.equal(data('cities'),'MI,TO,CO,PV');
        assert.equal(box('channels-copy','PV').checked,true);
        const popup=byId('channels-copy');
        const text=popup.shadowRoot.querySelector('input[type=text]');
        text.value='Milano,Pavia'; text.dispatchEvent(new window.Event('input',{bubbles:true})); text.dispatchEvent(new window.Event('change',{bubbles:true}));
        assert.equal(data('cities'),'MI,PV');
        app.data.setItem('locked',true);
        assert.ok(box('channels','MI').disabled);
        app.data.setItem('locked',false);
        for(const code of ['MI','PV']) box('channels-copy',code).click();
        assert.equal(data('cities'),null);
        assert.equal([...byId('channels').control.querySelectorAll('input')].some(box=>box.checked),false);
        await tick(30);
        assert.ok(data('documents').getNode('manual.fixed'));
        assert.equal(data('documents').getNode('manual.fixed').attr.checked,'disabled:on');
    },
    async w15({byId, data, app}) {
        await tick();
        assert.equal(byId('choice').control.value, 'Rome');
        // No popup API exists in jsdom; browser tests cover the actual query gesture.
        app.data.setItem('choice', 'New city');
        assert.equal(data('choice'), 'New city');
        assert.equal(byId('choice-copy').control.value, 'New city');
    },
    async w13({byId, data, app}) {
        await tick();
        assert.equal(byId('choice').control.value, 'Express');
        assert.equal(data('choice'), 'express');
        app.data.setItem('choice', 'pickup'); await tick();
        assert.equal(byId('choice-copy').control.value, 'Pick up');
    },
    async w14({byId, data, app}) {
        await tick();
        const samples = data('samples');
        assert.equal(samples.getNodes().length, 100);
        const first = samples.getItem('item_001.name');
        assert.match(first, /^Sample 001 — value \d+$/);
        assert.equal(byId('choice').control.value, first);
        // The callback uses ordinary Data access; repeated searches preserve the dataset.
        const reader = {GET: path => app.data.getItem(path)};
        const one = app.logic.searchChoices(reader, {_querystring: 'Sample 02'});
        const two = app.logic.searchChoices(reader, {_querystring: 'Sample 02'});
        assert.equal(one.rows.length, 10); assert.deepEqual(one, two);
        app.data.setItem('choice', 'item_025'); await tick();
        assert.equal(byId('choice-copy').control.value, samples.getItem('item_025.name'));
        assert.equal(samples.getItem('item_001.name'), first);
    },
    c22({app, byId, editField, data}) {
        assert.equal(byId('width-preview').style.width, '38px');
        editField('width-input', '80', 'input');
        assert.equal(byId('width-preview').style.width, '80px');
        assert.equal(data('transforms.width'), 80);
        editField('width-input', '', 'input');
        assert.equal(byId('width-preview').style.width, '');
        assert.equal(byId('name-input').control.readOnly, true);
        byId('draft-input').control.click();
        assert.equal(byId('name-input').control.readOnly, false);
        editField('amount-input', '45.5', 'input');
        assert.equal(byId('amount-display').textContent, app.format(45.5, {pattern: '0.00', mask: 'Total: {} €'}));
        assert.equal(byId('amount-title').title, app.format(45.5, {pattern: '0.00', mask: '{} €'}));
        assert.equal(data('transforms.amount'), 45.5);
    },

    b01({byId, editField}) {
        assert.equal(byId('caption').textContent, 'Pointers');
        assert.equal(byId('form-name').textContent, 'Ada Lovelace');
        editField('caption-field', 'New caption');
        assert.equal(byId('caption').textContent, 'New caption');
        assert.equal(byId('symbolic').textContent, 'New caption');
        assert.equal(byId('first-caption').textContent, 'Pointers');
        assert.equal(byId('role').textContent, 'Mathematician');
        editField('role-field', 'Writer');
        assert.equal(byId('role').textContent, 'Writer');
    },
    async b02({byId, editField, selectChoice, data}) {
        assert.equal(byId('name').textContent, 'Ada Lovelace');
        await selectChoice('record', 'Alan Turing');
        assert.equal(byId('field').textContent, 'Computer science');
        editField('name-field', 'A. M. Turing');
        await selectChoice('record', 'Grace Hopper');
        assert.equal(byId('name').textContent, 'Grace Hopper');
        assert.equal(data('people.alan.name'), 'A. M. Turing');
    },
    b03({byId}) {
        assert.equal(byId('customer').control.value, 'Grace Hopper');
        assert.equal(byId('quantity').control.value, '1');
        assert.equal(byId('out-note').textContent, 'No note');
        assert.equal(byId('out-price').textContent, '12.5');
        assert.equal(byId('out-currency').textContent, 'EUR');
        assert.equal(byId('out-city').textContent, 'London');
    },
    b04({byId, edit, click, data, window}) {
        assert.equal(byId('text').value, 'Edit me');
        assert.equal(byId('color').value, '#456bc4');
        assert.deepEqual([...byId('topics').selectedOptions].map(option => option.value), ['html', 'data']);
        edit('text', 'typed', 'input');
        assert.equal(data('edit.text'), 'Edit me', 'not live: input does not write');
        byId('text').dispatchEvent(new window.Event('change', {bubbles: true}));
        assert.equal(byId('out-text').textContent, 'typed');
        click('live');
        assert.equal(data('edit.live'), true);
        edit('number', '7', 'input');
        assert.equal(data('edit.number'), 7);
        assert.equal(byId('out-number').textContent, '7');
        edit('size', 'L');
        assert.equal(data('edit.size'), 'L');
    },
    b05({byId, click, data}) {
        assert.equal(byId('newsletter').checked, true);
        assert.equal(byId('plus').checked, true);
        click('invoice');
        assert.equal(data('choice.invoice'), true);
        click('team');
        assert.deepEqual(['basic', 'plus', 'team'].map(key => data(`choice.plan.${key}`)), [null, false, true]);
        click('basic');
        assert.deepEqual(['basic', 'plus', 'team'].map(key => data(`choice.plan.${key}`)), [true, false, false]);
        assert.equal(byId('out-plan-plus').textContent, 'false');
    },
    async b06({byId, editField}) {
        const box = byId('box');
        assert.equal(box.className, 'card');
        assert.equal(box.style.fontSize, '1.5rem');
        assert.equal(box.style.borderTopLeftRadius, '8px');
        assert.equal(box.style.borderStyle, 'dashed');
        editField('style', 'color: red');
        assert.equal(box.style.color, 'rgb(255, 255, 255)', 'the shortcut wins over style');
        byId('show').control.click();
        assert.equal(box.style.visibility, 'hidden');
        byId('hide').control.click();
        assert.equal(box.hidden, true);
        const tone = byId('tone');
        tone.toggle.click();
        await tick();
        [...tone.choices.querySelectorAll('[role=option]')].find(item => item.textContent === 'card status status--warning').click();
        assert.equal(box.className, 'card status status--warning');
    },
    b07({byId, editField}) {
        assert.equal(byId('circle').getAttribute('r'), '40');
        assert.equal(byId('circle').namespaceURI, 'http://www.w3.org/2000/svg');
        editField('radius', '65', 'input');
        assert.equal(byId('circle').getAttribute('r'), '65');
        assert.equal(byId('radius-label').textContent, '65');
        editField('bar', '#23745b');
        assert.equal(byId('bar-shape').getAttribute('fill'), '#23745b');
    },
    b08({byId, click}) {
        const items = () => byId('items').querySelectorAll('li').length;
        click('freeze');
        assert.equal(byId('frozen').textContent, 'Structural updates frozen: true');
        click('add');
        assert.equal(byId('count').textContent, '1', 'built elements follow the Data under freeze');
        click('removeLast');
        click('removeLast');
        assert.equal(items(), 3, 'the removal waits for the thaw');
        click('thaw');
        assert.equal(items(), 1);
        assert.equal(byId('count').textContent, '1');
        assert.equal(byId('frozen').textContent, 'Structural updates frozen: false');
    },
    b09({byId, edit, click, data}) {
        assert.deepEqual(data('form.topics'), ['html']);
        assert.deepEqual([...byId('topics').selectedOptions].map(option => option.value), ['html']);
        edit('topics', 'svg');
        assert.deepEqual(data('form.topics'), ['svg']);
        assert.equal(byId('name').value, 'Ada Lovelace');
        assert.equal(byId('weekly').checked, true);
        assert.equal(byId('region').value, 'south');
        edit('name', 'Grace Hopper');
        assert.equal(byId('out-name').textContent, 'Grace Hopper');
        edit('intensity', '85', 'input');
        assert.equal(data('form.intensity'), 85);
        click('daily');
        assert.equal(data('form.frequency.weekly'), false);
        assert.equal(data('form.frequency.daily'), true);
    },
    b10({byId, editField}) {
        assert.equal(byId('rect').getAttribute('width'), '95');
        editField('stroke', '12', 'input');
        assert.equal(byId('polyline').getAttribute('stroke-width'), '12');
        editField('label', 'Shapes', 'input');
        assert.equal(byId('caption').textContent, 'Shapes');
        editField('triangle', '#b13d48');
        assert.equal(byId('polygon').getAttribute('fill'), '#b13d48');
    },
    b11({byId, editField, data, dom}) {
        assert.equal(byId('title').textContent, 'A day of small interfaces');
        assert.equal(dom.window.document.querySelector('main').tagName, 'MAIN');
        assert.deepEqual([...byId('ring-hall').closest('svg').querySelectorAll('text')].map(item => item.textContent), ['Entrance', 'Studio', 'Hall']);
        editField('title-field', 'Small interfaces', 'input');
        assert.equal(byId('title').textContent, 'Small interfaces');
        byId('show-theo').control.click();
        assert.equal(data('event.show.theo'), false);
        assert.equal(byId('session-1').style.visibility, 'hidden');
        assert.equal(byId('session-2').style.visibility, '');
        assert.equal(byId('ring-studio').style.visibility, '');
        assert.equal(byId('ring-entrance').style.visibility, 'hidden');
        byId('stop-hall').control.click();
        assert.deepEqual(['entrance', 'studio', 'hall'].map(key => data(`event.stop.${key}`)), [false, false, true]);
        assert.equal(byId('ring-studio').style.visibility, 'hidden');
        assert.equal(byId('ring-hall').style.visibility, '');
        byId('faq-open').control.click();
        assert.ok([...dom.window.document.querySelectorAll('details')].every(details => details.open));
    },
    c01({byId, editField}) {
        assert.equal(byId('total').textContent, '50');
        assert.equal(byId('gross').textContent, '60');
        assert.equal(byId('size').textContent, 'small order');
        editField('vat', '0.1', 'input');
        assert.equal(byId('gross').textContent, '60', 'a = parameter does not trigger');
        editField('quantity', '10', 'input');
        assert.equal(byId('total').textContent, '125');
        assert.equal(byId('gross').textContent, '137.5');
        assert.equal(byId('size').textContent, 'large order');
    },
    async c02({byId, editField, click}) {
        assert.equal(byId('warning').style.visibility, 'hidden');
        editField('name', '  ', 'input');
        assert.equal(byId('warning').style.visibility, '');
        click('request');
        await tick(BUTTON_GUARD_MS);
        click('request');
        assert.equal(byId('requests').textContent, '2');
        editField('query', 'svg', 'input');
        assert.equal(byId('searched').textContent, '');
        await tick(450);
        assert.equal(byId('searched').textContent, 'Searching for svg');
        await tick(0);
        assert.ok(Number(byId('ticks').textContent) >= 1, '_onStart ran');
        editField('interval', '0');
    },
    c03({byId, editField}) {
        assert.equal(byId('final').textContent, '80');
        editField('price', '120', 'input');
        assert.equal(byId('final').textContent, '108');
        assert.equal(byId('changes').textContent, '1');
        assert.match(byId('reason').textContent, /: price 120$/);
    },
    c04({byId, editField, click, data}) {
        assert.equal(byId('full-name').textContent, 'Ada Lovelace');
        assert.equal(byId('verdict').textContent, 'Not yet');
        assert.equal(byId('bar').getAttribute('width'), '120');
        assert.equal(byId('start').disabled, true);
        editField('score', '70', 'input');
        assert.equal(byId('verdict').className, 'status status--success');
        assert.equal(byId('verdict').title, 'Score 70 of 100');
        editField('last', 'Byron', 'input');
        assert.equal(byId('full-name').textContent, 'Ada Byron');
        byId('accepted').control.click();
        assert.equal(byId('start').disabled, false);
        click('start');
        assert.equal(data('player.started'), true);
    },
    async c05({byId, click}) {
        click('set');
        assert.equal(byId('value').textContent, '1');
        assert.equal(byId('notified').textContent, '1');
        click('put');
        assert.equal(byId('value').textContent, '1', 'PUT is silent');
        assert.equal(byId('notified').textContent, '1');
        click('get');
        assert.equal(byId('read').textContent, '11');
        click('fire');
        click('fire');
        assert.equal(byId('pings').textContent, '2', 'FIRE is delivered also with an equal value');
        assert.equal(byId('last').textContent, 'now');
        click('fire-after');
        assert.equal(byId('pings').textContent, '2');
        await tick(1050);
        assert.equal(byId('pings').textContent, '3');
        assert.equal(byId('last').textContent, 'later');
    },
    async c06({byId, click}) {
        click('press');
        await tick(BUTTON_GUARD_MS);
        click('press', {shiftKey: true});
        assert.equal(byId('clicks').textContent, '2');
        assert.equal(byId('keys').textContent, 'Shift');
        click('save');
        assert.equal(byId('saved-with').textContent, 'fired with true');
        await tick(BUTTON_GUARD_MS);
        click('save', {altKey: true});
        assert.equal(byId('saved-with').textContent, 'fired with Alt');
        click('save-close');
        assert.equal(byId('log').textContent, 'save, close');
    },
    c07({byId, click, edit, window}) {
        click('chip-green');
        assert.equal(byId('clicked').textContent, 'chip-green');
        edit('typing', 'abc', 'input');
        assert.equal(byId('length').textContent, '3');
        byId('typing').dispatchEvent(new window.KeyboardEvent('keydown', {key: 'x', bubbles: true}));
        assert.equal(byId('key').textContent, 'x');
        byId('hover-box').dispatchEvent(new window.MouseEvent('mouseover', {bubbles: true}));
        assert.equal(byId('hover-box').className, 'card status status--success');
        byId('hover-box').dispatchEvent(new window.MouseEvent('mouseout', {bubbles: true}));
        assert.equal(byId('hover-box').className, 'card');
    },
    async c08({app, byId, editField, click, data, calls}) {
        // 1. first render
        assert.equal(byId('caption').textContent, 'The story of a page');
        assert.equal(byId('quantity').control.value, '2');
        assert.equal(byId('total').textContent, 'Local total: 2');
        assert.equal(byId('circle').getAttribute('r'), '28');
        assert.equal(byId('circle').getAttribute('fill'), '#23745b');
        assert.equal(byId('small').control.checked, true);
        // 2. editing, live false then true
        editField('caption-field', 'Typed', 'input');
        assert.equal(byId('caption').textContent, 'The story of a page');
        byId('live').control.click();
        editField('caption-field', 'Typed live', 'input');
        assert.equal(byId('caption').textContent, 'Typed live');
        // 3, 4. formula, controller, radio
        byId('large').control.click();
        assert.deepEqual([data('story.size.small'), data('story.size.large')], [false, true]);
        assert.equal(byId('total').textContent, 'Local total: 6');
        editField('quantity', '4');
        assert.equal(byId('total').textContent, 'Local total: 12');
        assert.equal(byId('circle').getAttribute('fill'), '#b13d48');
        // 5. button
        click('press', {shiftKey: true});
        assert.equal(byId('presses').textContent, 'Pressed 1 times');
        assert.equal(byId('modifiers').textContent, 'with Shift');
        // 6. freeze, Data change, removal, one thaw
        click('freeze');
        click('removeNote');
        editField('quantity', '1');
        assert.equal(byId('notes').children.length, 2);
        click('thaw');
        assert.equal(byId('notes').children.length, 1);
        assert.equal(byId('total').textContent, 'Local total: 3');
        // 7. later 0.2.14 stage: only explicit requests update the server quote.
        const requests = () => calls.filter(({contentType, name}) => contentType === 'data' && name === 'quote');
        assert.equal(requests().length, 0, 'the complete local trial needed no endpoint call');
        assert.equal(byId('quote').textContent, '');
        byId('small').control.click(); editField('quantity', '2');
        click('request-quote'); await tick(0);
        assert.equal(data('story.quote'), 2);
        byId('large').control.click(); byId('gift').control.click();
        assert.equal(byId('total').textContent, 'Local total: 11');
        assert.equal(byId('quote').textContent, '2');
        assert.equal(requests().length, 1, 'editing does not trigger the click-only RPC');
        await tick(BUTTON_GUARD_MS); click('request-quote'); await tick(0);
        assert.equal(data('story.quote'), 11, 'the = arguments are read afresh on click');
        editField('quantity', '0'); await tick(BUTTON_GUARD_MS); click('request-quote'); await tick(0);
        assert.equal(byId('quote-error').textContent, 'application_error: Choose at least one item');
        assert.equal(data('story.quote'), 11, 'failure preserves the last successful quote');
        editField('quantity', ''); await tick(BUTTON_GUARD_MS); click('request-quote'); await tick(0);
        assert.equal(byId('quote-error').textContent, 'application_error: Choose at least one item');
        assert.equal(data('story.quote'), 11);
        editField('quantity', '3'); await tick(BUTTON_GUARD_MS); click('request-quote'); await tick(0);
        assert.equal(data('story.quote'), 14);
        assert.equal(byId('quote-error').textContent, '', 'success clears the previous error');
        assert.equal(requests().length, 5);
        // 8. close
        app.dispose();
        assert.equal(app.state, 'disposed');
    },
    async c09({byId, data}) {
        await tick(0);
        assert.equal(byId('price').textContent, '12.5');
        assert.equal(byId('rate').textContent, '22');
        assert.equal(data('invoice.gross'), 15.25, 'the endpoint answered the _init call');
        assert.equal(byId('gross').textContent, '15.25');
    },
    async c10({byId, editField}) {
        await tick(550);
        assert.equal(byId('total').textContent, '10');
        assert.equal(byId('status').textContent, 'Answered 10 for 1');
        editField('quantity', '1', 'input');
        editField('quantity', '12', 'input');
        await tick(0);
        assert.equal(byId('total').textContent, '10', '_delay waits for a pause');
        await tick(550);
        assert.equal(byId('total').textContent, '96');
        assert.equal(byId('status').textContent, 'Answered 96 for 12');
    },
    async c11({byId, click, data}) {
        click('reserve');
        await tick(0);
        assert.equal(byId('error').textContent, 'application_error: Lamp is out of stock');
        assert.equal(data('stock.reserved'), null, 'a failed call writes nothing');
        click('cancel');
        await tick(0);
        assert.equal(byId('error').textContent, 'not_authenticated: Access refused: cancel');
        assert.equal(data('stock.reserved'), null, 'the protected method did not run');
    },
    async c12({byId, selectChoice}) {
        await tick(0);
        assert.equal(byId('name').textContent, 'Lamp', 'the fragment requested at start');
        assert.equal(byId('stock').textContent, '3 in stock');
        await selectChoice('record', 'Chair');
        await tick(0);
        assert.equal(byId('name').textContent, 'Chair', 'a ^ parameter change requests again');
        assert.equal(byId('stock').textContent, '12 in stock');
    },
    async c13({byId, selectChoice, calls}) {
        const requests = () => calls.filter(({contentType, name}) => contentType === 'source' && name === 'rules').length;
        await tick(0);
        assert.equal(byId('rule').textContent, 'Ships in two days, bulbs not included.');
        assert.equal(byId('mounts').textContent, '1');
        assert.equal(byId('status').textContent, 'Mounted the lighting rules');
        assert.equal(requests(), 1);
        await selectChoice('product', 'Spotlight');
        await tick(0);
        assert.equal(byId('name').textContent, 'Spotlight');
        assert.equal(byId('mounts').textContent, '1', 'the existing fragment stays mounted');
        assert.equal(requests(), 1, 'observe the transport independently: same category skips a call');
        await selectChoice('product', 'Chair');
        await tick(0);
        assert.equal(byId('rule').textContent, 'Ships in a week, assembly required.');
        assert.equal(byId('mounts').textContent, '2');
        assert.equal(requests(), 2);
        assert.equal(byId('status').textContent, 'Mounted the seating rules');
        await selectChoice('product', 'Lamp');
        await tick(0);
        assert.equal(requests(), 3, 'only the last mounted result is cached');
        assert.equal(byId('mounts').textContent, '3');
    },
    async c14({byId, selectChoice, click, calls, app}) {
        const requests = () => calls.filter(({contentType, name}) => contentType === 'data' && name === 'load_menu').length;
        await tick(0);
        assert.equal(byId('menu').textContent, 'Soup, Risotto, Fish', 'the first bound read starts loading');
        assert.equal(app.data.getResolver('kitchen.menu').cacheTime, 5);
        assert.equal(byId('read-value').textContent, '', 'a snapshot needs an explicit read');
        click('read-menu');
        assert.equal(byId('read-value').textContent, 'Soup, Risotto, Fish');
        assert.equal(requests(), 1, 'reading a fresh cache sends nothing');
        await selectChoice('table', 'Drinks');
        await tick(0);
        assert.equal(byId('menu').textContent, 'Water, Lemonade, Coffee');
        assert.equal(byId('read-value').textContent, 'Soup, Risotto, Fish', 'the copied snapshot does not subscribe to menu');
        assert.equal(requests(), 2);
        await tick(5100);
        assert.equal(requests(), 2, 'expiry alone is not a refresh timer');
        click('read-menu');
        click('read-menu');
        assert.equal(requests(), 3, 'explicit expired read starts one call; concurrent read coalesces');
        assert.equal(byId('read-value').textContent, 'Water, Lemonade, Coffee');
        await tick(0);
        click('read-menu');
        assert.equal(requests(), 3, 'response renews the cache window');
    },
};

const b01Basic = CHECKS.b01;
CHECKS.b01 = async ctx => {
    await b01Basic(ctx);
    assert.equal(ctx.byId('local-name').textContent, 'Inner');
    assert.equal(ctx.byId('anchor-name').textContent, 'Outer');
    assert.equal(ctx.byId('parent-name').textContent, 'Outer');
    ctx.app.data.setItem('contexts.name', 'Outside');
    assert.equal(ctx.byId('anchor-name').textContent, 'Outside');
    assert.equal(ctx.byId('local-name').textContent, 'Inner');
};
const c02Basic = CHECKS.c02;
CHECKS.c02 = async ctx => {
    await c02Basic(ctx);
    const count = key => ctx.data(`demo.${key}`);
    ctx.editField('tracked-name', 'Mira');
    assert.equal(count('name_exact'), 1); assert.equal(count('name_all'), 1);
    ctx.click('setName');
    assert.equal(count('name_exact'), 2); assert.equal(count('name_all'), 2);
    ctx.click('replaceFilter');
    assert.equal(count('name_exact'), 2); assert.equal(count('name_all'), 3);
    assert.equal(count('address_exact'), 0); assert.equal(count('address_all'), 1);
    ctx.click('changeCity');
    assert.equal(count('address_exact'), 0); assert.equal(count('address_all'), 2);
};
const c11Basic = CHECKS.c11;
CHECKS.c11 = async ctx => {
    await c11Basic(ctx);
    assert.equal(ctx.byId('protected-source'), null);
    assert.equal(ctx.app.src.source.getNodeByAttr('id', 'protected-source'), null);
    assert.equal(ctx.byId('hidden-source').hidden, true);
    assert.ok(ctx.app.src.source.getNodeByAttr('id', 'hidden-source'));
};
CHECKS.c15 = async ({byId, click, data}) => {
    assert.equal(byId('trace').textContent, 'init → built → start');
    assert.equal(data('lifecycle.ticks'), 1);
    click('inspect'); assert.equal(byId('lookup').textContent, 'Source → DOM → same Source');
    click('freeze'); const visible = byId('branch-ticks').textContent;
    await tick(1100); assert.ok(data('lifecycle.ticks') > Number(visible));
    assert.equal(byId('branch-ticks').textContent, String(data('lifecycle.ticks')));
    click('thaw'); assert.equal(byId('branch-ticks').textContent, String(data('lifecycle.ticks')));
    assert.equal(byId('trace').textContent, 'init → built → start');
    click('remove'); const stopped = data('lifecycle.ticks');
    await tick(1100); assert.equal(data('lifecycle.ticks'), stopped);
    assert.equal(byId('observed'), null);
    assert.equal(byId('trace').textContent, 'init → built → start');
    click('inspect'); assert.equal(byId('lookup').textContent, 'Source branch absent');
};
CHECKS.c16 = async ({byId, edit, resize}) => {
    assert.equal(byId('greeting').textContent, 'Hello, Ada');
    assert.equal(byId('card').title, 'Customer: Ada');
    assert.equal(byId('card').getAttribute('customer'), 'Ada');
    edit('name', 'Grace', 'input');
    assert.equal(byId('greeting').textContent, 'Hello, Grace');
    assert.equal(byId('card').title, 'Customer: Grace');
    assert.equal(byId('card').getAttribute('customer'), 'Grace');
    edit('name', '', 'input'); assert.equal(byId('greeting').textContent, '');
    assert.equal(byId('preview').getAttribute('sandbox'), '');
    assert.equal(byId('preview').hasAttribute('srcdoc'), false);
    resize(byId('preview'), 360, 180);
    edit('html', '<h2>Preview two</h2>', 'input');
    assert.equal(byId('preview').srcdoc, '<h2>Preview two</h2>');
};
CHECKS.c17 = async ({window, app, byId, editField, click, data}) => {
    const blobs = new Map(), links = [];
    window.URL.createObjectURL = blob => { const url = `blob:${blobs.size}`; blobs.set(url, blob); return url; };
    window.URL.revokeObjectURL = () => {};
    window.HTMLAnchorElement.prototype.click = function () { links.push({href: this.href, name: this.download}); };
    const read = index => new Promise(resolve => { const reader = new window.FileReader();
        reader.onload = () => resolve(reader.result); reader.readAsText(blobs.get(links[index].href)); });
    click('inspect'); assert.match(byId('types').textContent, /note: null/);
    editField('name', 'Grace'); editField('seats', '3'); click('save');
    assert.equal(links[0].name, 'registration.tytx.json');
    const saved = await read(0); editField('name', 'Changed');
    let chosen = saved;
    window.HTMLInputElement.prototype.click = function () {
        Object.defineProperty(this, 'files', {value: [new File([chosen], 'chosen.json')]});
        this.dispatchEvent(new window.Event('change'));
    };
    click('restore'); await tick(20);
    assert.equal(data('exchange.record.name'), 'Grace');
    assert.equal(data('exchange.record.seats'), 3);
    assert.equal(data('exchange.record.confirmed'), true);
    assert.equal(data('exchange.record.note'), null);
    assert.equal(data('exchange.record.address.city'), 'Rome');
    click('exportJson'); const exported = await read(1);
    assert.equal(JSON.parse(exported).find(item => item.label === 'name').value, 'Grace');
    click('exportXml'); assert.match(await read(2), /<record>/);
    chosen = exported; click('restore'); await tick(20);
    assert.match(byId('status').textContent, /not a saved Gramlot branch/);
    assert.equal(data('exchange.record.name'), 'Grace');
    click('previewMail'); assert.match(byId('mail').textContent, /address.city: Rome/);
    assert.equal(links.length, 3, 'preview sends no mail');
};

test('c13: a request in flight is never cancelled; a change during the flight discards its answer, and _cachedRemote skips the unchanged request', async t => {
    const family = families.find(({key}) => key === 'rpc');
    const example = family.examples.find(({key}) => key === 'c13');
    const page = await mount(t, family, example, {hold: ({contentType, name, params}) => contentType === 'source' && name === 'rules' && params.category === 'seating'});
    try {
        const {byId, selectChoice, release, calls} = page;
        const rules = () => calls.filter(({contentType, name}) => contentType === 'source' && name === 'rules').map(({params}) => params.category);
        await tick(0);
        assert.deepEqual(rules(), ['lighting']);
        assert.equal(byId('mounts').textContent, '1');
        await selectChoice('product', 'Chair');                    // B: sent, answer held
        await tick(0);
        assert.deepEqual(rules(), ['lighting', 'seating']);
        await selectChoice('product', 'Lamp');                     // back to A during the flight: sets the flag, sends nothing
        await tick(0);
        assert.deepEqual(rules(), ['lighting', 'seating']);
        assert.equal(byId('mounts').textContent, '1');
        release();                                            // B answers with the flag set: the answer is discarded
        await tick(0);
        // Amendment 11.106: the new request reads the current Data. A is equal to the fragment
        // mounted last, so _cachedRemote skips it and nothing is mounted.
        assert.deepEqual(rules(), ['lighting', 'seating']);
        assert.equal(byId('mounts').textContent, '1');
        assert.equal(byId('rule').textContent, 'Ships in two days, bulbs not included.');
        assert.equal(byId('status').textContent, 'Mounted the lighting rules');
        assert.deepEqual(page.errors, []);
    } finally {
        page.app.dispose();
    }
});

test('every family folder has a README and every example its Python, JavaScript, Rust and README files', () => {
    assert.deepEqual(families.map(({key}) => key), ['html_svg', 'components', 'uploader', 'binding', 'controllers', 'rpc', 'layout', 'grid', 'charts', 'presentation', 'menus', 'editors', 'tools', 'composition', 'grouplets', 'realtime']);
    const keys = new Set();
    for (const family of families) {
        assert.ok(existsSync(new URL('README.md', folder(family.key))), `${family.key}/README.md`);
        for (const example of family.examples) {
            assert.ok(!keys.has(example.key), `unique route ${example.key}`);
            keys.add(example.key);
            for (const suffix of ['.py', '.js', '.rs', '.md']) {
                assert.ok(existsSync(new URL(`${example.folder}${suffix}`, folder(family.key))),
                    `${family.key}/${example.folder}${suffix}`);
            }
        }
    }
});

// The browser code of a lesson `foo.js` is in `foo_aux.js`: the page file does not go to the browser.
test('every page module exports Page and no Logic', async () => {
    for (const family of families) {
        for (const example of family.examples) {
            const module = await import(new URL(`${example.folder}.js`, folder(family.key)));
            assert.equal(typeof module.Page, 'function', `${example.key} Page`);
            assert.ok(!('Logic' in module), `${example.key} exports Logic`);
        }
    }
});

test('the pages follow the naming and theme conventions (GC-225)', () => {
    for (const family of families) for (const example of family.examples) for (const suffix of ['.py', '.js']) {
        const text = readFileSync(new URL(`${example.folder}${suffix}`, folder(family.key)), 'utf8');
        const name = `${family.key}/${example.folder}${suffix}`;
        assert.doesNotMatch(text, /\bpage\s*=/, `${name}: never page for an element`);
        assert.doesNotMatch(text, /\bpane\s*=\s*root\.main\(/, `${name}: html_main is held in main_content`);
        assert.doesNotMatch(text, /themes\/gramlot-base/, `${name}: the server links the base theme`);
    }
});

for (const family of families.filter(({key}) => key !== 'html_svg')) {
    for (const example of family.examples) {
        // c14 observes expiry of a five-second cache; Bun defaults to five seconds per test.
        test(`${family.key}/${example.folder}: mounts without errors and behaves as its README says`, {timeout: 10000}, async t => {
            const page = await mount(t, family, example);
            try {
                assert.ok(page.byId('gramlot-root').childElementCount > 0);
                for (const editor of page.dom.window.document.querySelectorAll('gramlot-code-mirror')) await editor.ready;
                await CHECKS[example.key]?.(page);
                assert.deepEqual(page.errors, []);
            } finally {
                page.app.dispose();
            }
        });
    }
}

// The choice code `none` reaches the chart as the empty string, and `open,close` stays one code.
test('chart-types-11: each choice reaches the chart paths with the values of the lesson', {timeout: 10000}, async t => {
    const page = await mount(t, {folder: '86-chart-types'}, {key: 'chart-types-11', folder: 'diagnosis'},
        {application: 'chart_gallery'});
    const {app, byId, data, selectChoice, errors} = page;
    try {
        await tick();
        const shown = key => byId(`diagnosis-${key}`).control.value;
        const measures = () => ['candlestick', 'bar'].map(type =>
            page.dom.window.document.querySelector(`gramlot-chart-${type}`).parameters.valueFields);
        assert.deepEqual([data('diagnosis.close'), shown('close')], ['close', 'Close']);
        assert.deepEqual([data('diagnosis.measures'), shown('measures')], ['open,close', 'Open and close']);
        for (const [key, caption, value] of [
            ['close', 'None', ''], ['close', 'Volume', 'volume'], ['close', 'Close', 'close'],
            ['measures', 'None', ''], ['measures', 'Volume', 'volume'], ['measures', 'Open and close', 'open,close'],
        ]) {
            await selectChoice(`diagnosis-${key}`, caption);
            await tick();
            assert.strictEqual(data(`diagnosis.${key}`), value, `${key}: ${caption}`);
            assert.equal(shown(key), caption);
            assert.deepEqual(measures(), [['open', 'high', 'low', ...data('diagnosis.close') ? [data('diagnosis.close')] : []].join(','),
                data('diagnosis.measures') || null]);
        }
        // The list offers None as an option, and the field follows a change of the chart path.
        byId('diagnosis-measures').toggle.click();
        await tick();
        assert.deepEqual([...byId('diagnosis-measures').choices.querySelectorAll('[role=option]')].map(item => item.textContent),
            ['Open and close', 'Volume', 'None']);
        // Null, the empty string and a code are three values: the result does not depend on the previous one.
        const writes = [];
        for (const key of ['close', 'measures']) {
            app.data.subscribe(`test-${key}`, {any: ({node}) => { if (node.label === key) writes.push(node.value); }});
            const code = key === 'close' ? 'close' : 'open,close';
            const captions = new Map([[null, ''], ['', 'None'], ['volume', 'Volume'], [code, key === 'close' ? 'Close' : 'Open and close']]);
            for (const value of ['volume', null, '', null, code, null, 'volume', '', code]) {
                writes.length = 0;
                app.data.setItem(`diagnosis.${key}`, value);
                await tick();
                assert.strictEqual(data(`diagnosis.${key}`), value, `${key}: ${JSON.stringify(value)}`);
                assert.equal(shown(key), captions.get(value));
                assert.deepEqual(writes, [value], `${key}: one write, without feedback`);
            }
            app.data.unsubscribe(`test-${key}`);
        }
        // The notice replaces the chart for the empty string and for null; its dialog opens from "More info".
        for (const value of ['', null]) {
            app.data.setItem('diagnosis.close', value);
            app.data.setItem('diagnosis.measures', value);
            await tick();
            for (const [type, message] of [['candlestick', /4 measures/], ['bar', /at least one measure/]]) {
                const box = page.dom.window.document.querySelector(`gramlot-chart-${type}`).shadowRoot.querySelector('.chart-notice');
                // The chart checks its columns after it loads the engine; JSDOM cannot draw the earlier valid charts.
                for (let turn = 0; turn < 100 && !message.test(box.textContent); turn++) await tick(10);
                assert.equal(box.hidden, false);
                assert.match(box.querySelector('[role=alert]').textContent, message);
                const dialog = box.querySelector('dialog');
                dialog.showModal = () => { dialog.open = true; };
                box.querySelector('button').click();
                assert.equal(dialog.open, true);
                assert.ok(dialog.querySelector('table'));
                dialog.open = false;
            }
        }
        assert.deepEqual(errors, []);
    } finally {
        app.dispose();
    }
});

for (const [key, folder, path, first, second] of [
    ['chart-synchronized', '01-synchronized', 'paired.peer.syncKey', ['run', 'Linked'], ['separate', 'Separate']],
    ['chart-confidence-bands', '02-confidence_bands', 'interval.options.bands.range.fill', ['#15877c40', 'Shaded'], ['transparent', 'Outline only']],
    ['chart-independent', '03-independent', 'clocks.options.xFields.probe', ['probeSecond', 'Probe clock'], ['second', 'Reference clock']],
]) {
    test(`${key}: the choice keeps the codes of the chart options`, {timeout: 10000}, async t => {
        const {app, dom, data} = await mount(t, {folder: '04-series'}, {key, folder}, {application: 'chart_gallery'});
        try {
            await tick();
            const field = dom.window.document.querySelector('gramlot-filtering-select');
            assert.deepEqual([data(path), field.control.value], first);
            for (const [code, caption] of [second, first]) {
                field.toggle.click();
                await tick();
                [...field.choices.querySelectorAll('[role=option]')].find(option => option.textContent === caption).click();
                await tick();
                assert.deepEqual([data(path), field.control.value], [code, caption]);
            }
            assert.equal(field.clearChoice.disabled, true);
        } finally {
            app.dispose();
        }
    });
}
