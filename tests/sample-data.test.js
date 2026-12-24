import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {Bag} from '@genrojs/bag';
import {fromTytx} from '@genrojs/tytx';
import {buildGallery} from '../src/gramlot_examples/index.js';

const gallery = buildGallery();
const read = key => fromTytx(readFileSync(gallery.routes[key].data, 'utf8'));

test('every advertised sample companion decodes as a Data Bag in JavaScript', () => {
    const companions = Object.values(gallery.routes).filter(route => route.data);
    assert.ok(companions.length > 50, 'the convention covers the gallery, not just the pilot');
    for (const {data} of companions) {
        assert.ok(fromTytx(readFileSync(data, 'utf8')) instanceof Bag, data);
    }
});

test('sample records retain nested paths, types and attributes; UI preferences stay with controls', () => {
    const annotations = read('drawing-annotations').getItem('drawing.annotations');
    assert.ok(annotations instanceof Bag);
    const customer = read('b12');
    assert.equal(customer.getItem('customer.credit').toString(), '1250.5');
    assert.equal(customer.getItem('customer.active'), true);
    assert.equal(customer.getNode('customer.name').getAttr('caption'), 'Customer name');
    assert.equal(customer.getNode('ui.accent'), null);
    const pointers = read('b01');
    assert.equal(pointers.getItem('contexts.child.name'), 'Inner');
    assert.equal(pointers.getNode('person.name').getAttr('role'), 'Mathematician');
    const textbox = read('w01');
    assert.equal(textbox.getItem('customer'), 'Ada');
    for (const path of ['position', 'live', 'readonly']) assert.equal(textbox.getNode(path), null);
});

test('microphone starts stopped with configured axes and empty sample streams', () => {
    const data = read('system-monitor-02');
    assert.equal(data.getItem('audio.running'), false);
    assert.equal(data.getItem('audio.minimumDb'), -100);
    for (const [chart, measure] of [['waveform', 'amplitude'], ['spectrum', 'decibels']]) {
        const options = data.getItem(`audio.${chart}.options.${measure}`);
        assert.equal(options.getItem('axis'), 'left');
        assert.equal(options.getItem('color'), '#5470c6');
        assert.equal(data.getNode(`audio.${chart}.samples`), null);
    }
});

test('explicit setters are confined to Data lessons, editor state and gallery metadata', () => {
    for (const [key, route] of Object.entries(gallery.routes)) {
        if (!route.page.includes('/pages/') || ['b03', 'fundamentals-bindings', 'l08', 'gallery-tray'].includes(key)) continue;
        const text = readFileSync(route.page, 'utf8');
        const paths = {
            'multi-value-editor': ['.props', '.score', '.buttonFields', '.scoreFields'],
            'layout-stack-buttons': ['.page'],
            'menu-named-slots': ['.rows'],
            'gramlot-catalog': ['.components.selectedPath'],
        }[key] ?? [];
        assert.equal([...text.matchAll(/\.dataSetter\s*\(/g)].length, paths.length, key);
        for (const path of paths) assert.ok(text.includes(`.dataSetter({destination_path:'${path}'`), key);
    }
});
