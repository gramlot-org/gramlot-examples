import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {test} from 'node:test';
import {runInNewContext} from 'node:vm';

const source = readFileSync(new URL('../src/gramlot_examples/gallery/gallery_view.js', import.meta.url), 'utf8');
const first = {schema:1, key:'e01', revision:1, summary:'Summary', texts:{en:'English', it:'Italian'}};

function fixture(host, active = true) {
    const data = new Map([['liveKey',active ? 'e01' : null], ['liveHost',host], [host,'original']]);
    const gallery = {getItem:k => data.get(k), setItem:(k,v) => data.set(k,v)};
    const storage = new Map();
    const events = {};
    let proxy, next, response, reloads = 0, requests = 0;
    runInNewContext(source, {
        gramlot:{addProxy:(_,p) => {proxy=p;}, data:{getItem:key => key === '_gramlot.gallery' ? gallery : 'it'}},
        window:{addEventListener:(event,fn) => {events[event]=fn;}},
        document:{hidden:false}, AbortController, AbortSignal, TextEncoder, crypto, console,
        sessionStorage:{getItem:k=>storage.get(k),setItem:(k,v)=>storage.set(k,v),removeItem:k=>storage.delete(k)},
        location:{reload:() => reloads++},
        fetch:async (url, options) => {
            requests++;
            assert.equal(url, '/gallery-live/e01.json');
            assert.equal(options.cache, 'no-store');
            return {ok:true, json:async () => response};
        },
        setTimeout:fn => {next=fn;}, clearTimeout:() => {next=null;}
    });
    return {data, events, reloads:()=>reloads, requests:()=>requests, pending:()=>Boolean(next),
        async mount(input) {
            response = input;
            proxy.mount();
            await new Promise(resolve=>setImmediate(resolve));
        },
        async refresh(input) {
            response = input;
            await next();
        }
    };
}

test('standard pages never request live assets', async () => {
    const view = fixture('python', false);
    await view.mount(first);
    assert.equal(view.requests(),0);
    assert.equal(view.pending(),false);
});

test('Rust consumes localized text and ignores native code notifications and stale responses', async () => {
    const view = fixture('rust');
    await view.mount({...first,code:{rust:'different'}});
    assert.equal(view.data.get('explanation'),'Italian');
    await view.refresh({...first,revision:2,texts:{en:'Fallback'},summaries:{it:'Sommario'}});
    await view.refresh(first);
    await view.refresh({...first,key:'other', revision:3});
    assert.equal(view.data.get('summary'),'Sommario');
    assert.equal(view.data.get('explanation'),'Fallback');
    assert.equal(view.reloads(),0);
    view.events.pagehide({persisted:false});
    assert.equal(view.pending(),false);
});

test('unsaved native code prevents a reload until the draft is discarded', async () => {
    const view = fixture('javascript');
    await view.mount(first);
    view.data.set('javascript','draft');
    const changed = {...first, revision:2, code:{javascript:'different'}};
    await view.refresh(changed);
    assert.equal(view.reloads(),0);
    assert.equal(view.data.get('javascript'),'draft');
    assert.match(view.data.get('status'),/draft/);
    view.data.set('javascript','original');
    await view.refresh(changed);
    assert.equal(view.reloads(),1);
});

test('editorial mode refuses public editing and developer reload', async () => {
    const {applications} = await import('../src/gramlot_examples/site.js');
    const before = {...process.env};
    try {
        process.env.GRAMLOT_EDITORIAL_KEYS = 'e01';
        await assert.rejects(applications('node',true), /Editorial mode/);
        for (const name of ['GRAMLOT_LIVE_CODE','GRAMLOT_LIVE_DIR','GRAMLOT_LIVE_LESSONS']) {
            process.env[name] = '1';
            await assert.rejects(applications('node'), /Editorial mode/);
            delete process.env[name];
        }
    } finally {
        for (const key of ['GRAMLOT_EDITORIAL_KEYS','GRAMLOT_LIVE_CODE','GRAMLOT_LIVE_DIR','GRAMLOT_LIVE_LESSONS']) {
            if (before[key] === undefined) delete process.env[key];
            else process.env[key] = before[key];
        }
    }
});
