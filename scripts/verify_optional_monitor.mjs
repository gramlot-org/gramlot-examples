// Run with Node and Bun in separate processes, before and after the optional install.
import assert from 'node:assert/strict';
import {createRequire} from 'node:module';
import {readFileSync} from 'node:fs';
import {Bag} from '@gramlot/gramlot/page';

const mode = process.argv[2];
assert.ok(['absent','installed'].includes(mode));
const require = createRequire(import.meta.url);
const pkg = JSON.parse(readFileSync(new URL('../package.json',import.meta.url)));
assert.equal(pkg.dependencies.systeminformation,undefined);
assert.equal(pkg.optionalDependencies?.systeminformation,undefined);
assert.equal(pkg.peerDependenciesMeta.systeminformation.optional,true);
if (mode==='absent') assert.throws(()=>require.resolve('systeminformation'));
const loaded = () => Object.keys(require.cache).some(path=>path.includes('/systeminformation/'));
const {applications} = await import('../src/gramlot_examples/site.js');
const mounts = await applications(process.versions.bun?'bun':'node');
assert.ok(mounts.length);
const {PageStore} = await import('../src/gramlot_examples/advanced_gallery/pages/10-realtime/system_analysis.js');
const {lessons} = await import('../src/gramlot_examples/gallery/guide.js');
assert.ok(lessons.has('system-monitor-01') && lessons.has('e01'));
assert.equal(loaded(),false,'Discovery must not load systeminformation');
const store = {data:new Bag(),sample:PageStore.prototype.sample};
try {
    PageStore.prototype.main.call(store);
    clearTimeout(store.timer);
    assert.equal(store.sampler,undefined);
    store.data.setItem('control.running',false);
    await store.sample();
    clearTimeout(store.timer);
    assert.equal(loaded(),false,'A paused monitor must not load the optional package');
    store.data.setItem('control.running',true);
    store.timer=null;
    await store.sample();
    if (mode==='absent') {
        assert.match(store.data.getItem('error'),/npm install systeminformation@latest/);
        assert.equal(store.data.getItem('control.running'),false);
        assert.equal(store.data.getItem('control.unavailable'),true);
        assert.equal(store.timer,null);
        assert.equal(store.data.getItem('metrics.samples'),0);
    } else {
        assert.equal(store.data.getItem('error'),'');
        assert.equal(store.data.getItem('metrics.samples'),1);
        assert.ok(store.data.getItem('metrics.memory_usage').length);
        assert.ok(store.data.getItem('metrics.cores').length);
        assert.ok(loaded(),'Expected the real library on first measurement');
    }
} finally {
    clearTimeout(store.timer);
}
const {Page} = await import('../src/gramlot_examples/pages/00-html_svg/01-html_basics/01-hello_world.js');
assert.equal(typeof Page,'function');
console.log('System monitor',mode,'passed discovery, pause, sampling and unrelated page import');
