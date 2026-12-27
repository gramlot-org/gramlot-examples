import test from 'node:test';
import assert from 'node:assert/strict';
import {Bag, Page} from '@gramlot/gramlot/page';

const lessons = new URL('../src/gramlot_examples/advanced_gallery/pages/93-ai/', import.meta.url);
const load = id => import(new URL(id + '.js', lessons));
const text = value => ({stop_reason:'end_turn',content:[{type:'text',text:value}]});
const context = () => ({attachments:new Bag(),async feedback() {}});

test('native AI sessions call providers, enforce server limits', async t => {
    const env = {ANTHROPIC_API_KEY:'fixture',OPENAI_API_KEY:'fixture',
        ANTHROPIC_BASE_URL:'https://anthropic.test',OPENAI_BASE_URL:'https://openai.test/v1',
        GRAMLOT_AI_MODELS:'chosen',GRAMLOT_AI_MAX_MESSAGES:'4',GRAMLOT_AI_MAX_IMAGES:'1'};
    for (const [name,value] of Object.entries(env)) {
        const original = process.env[name];
        process.env[name] = value;
        t.after(() => { if (original === undefined) delete process.env[name]; else process.env[name] = original; });
    }
    const answers = [];
    const originalFetch = globalThis.fetch;
    t.after(() => { globalThis.fetch = originalFetch; });
    globalThis.fetch = async (url, options) => {
        if (url.hostname === 'openai.test' && url.pathname === '/v1/models') return Response.json({data:[{id:'gpt-image-2.5-flare'}]});
        if (url.hostname === 'anthropic.test' && url.pathname === '/v1/models') {
            const data = ['chosen','other'].map(id => ({id,display_name:id,lifecycle:'active'}));
            return Response.json({data});
        }
        if (url.hostname === 'openai.test' && url.pathname === '/v1/images/generations') {
            assert.equal(JSON.parse(options.body).prompt,'an apple');
            return Response.json({data:[{b64_json:'iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mP8/x8AAwMCAO+jfnkAAAAASUVORK5CYII='}]});
        }
        assert.equal(url.href,'https://anthropic.test/v1/messages');
        const body = JSON.parse(options.body);
        assert.equal(body.model,'chosen');
        assert.ok(answers.length,'an unexpected model request was sent');
        return Response.json(answers.shift());
    };
    const chat = await load('01-chat');
    const store = new chat.PageStore();
    store._sourceBuilder = () => new Page.sourceBuilder();
    store.start();
    t.after(() => store.close());
    assert.equal(store.data.getItem('settings.model'),'chosen');
    store.data.setItem('settings.model','other');
    await assert.rejects(store.processMessage('hello', context()),/available model/);
    store.data.setItem('settings.model','chosen');
    answers.push(text('Hello'));
    assert.equal(await store.processMessage('hello',context()),'Hello');
    assert.equal(store.data.getItem('turns'),1);
    assert.ok((await store.processMessage('/image an apple',context())).length);
    await assert.rejects(store.processMessage('/image an apple',context()),/1 AI images/);
    store.resetConversation('main');
    assert.equal(store.data.getItem('turns'),0);
    await assert.rejects(store.processMessage('hello',context()),/4 AI messages/);
});
