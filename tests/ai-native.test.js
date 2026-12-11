import test from 'node:test';
import assert from 'node:assert/strict';
import {mkdir, mkdtemp, readFile, rm, writeFile} from 'node:fs/promises';
import {tmpdir} from 'node:os';
import {dirname, join} from 'node:path';
import {Bag, Page} from '@gramlot/gramlot/page';

const lessons = new URL('../src/gramlot_examples/advanced_gallery/pages/93-ai/', import.meta.url);
const load = id => import(new URL(id + '.js', lessons));
const text = value => ({stop_reason:'end_turn',content:[{type:'text',text:value}]});
const tool = (name, input) => ({stop_reason:'tool_use',content:[{type:'tool_use',id:'fixture-call',name,input}]});
const context = () => ({attachments:new Bag(),async feedback() {}});

test('native AI sessions call providers, enforce server limits and continue only after an editor acknowledgement', async t => {
    const root = await mkdtemp(join(tmpdir(),'gramlot-ai-docs-'));
    t.after(() => rm(root,{recursive:true,force:true}));
    const manifest = JSON.parse(await readFile(new URL('../../../trials/visual_editor_chat/documentation.json',lessons)));
    for (const entry of manifest.documents.filter(d => d.repository === 'gramlot')) {
        const file = join(root,entry.path);
        await mkdir(dirname(file),{recursive:true});
        await writeFile(file,'# A fixture heading\n\nA fixture section.\n');
    }
    const env = {ANTHROPIC_API_KEY:'fixture',OPENAI_API_KEY:'fixture',GRAMLOT_DOCS_ROOT:root,
        ANTHROPIC_BASE_URL:'https://anthropic.test',OPENAI_BASE_URL:'https://openai.test/v1',
        GRAMLOT_AI_MODELS:'chosen',GRAMLOT_AI_MAX_MESSAGES:'4',GRAMLOT_AI_MAX_IMAGES:'1'};
    for (const [name,value] of Object.entries(env)) {
        const original = process.env[name];
        process.env[name] = value;
        t.after(() => { if (original === undefined) delete process.env[name]; else process.env[name] = original; });
    }
    const answers = [];
    const messages = [];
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
        messages.push(body.messages);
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

    const editor = await load('02-visual_editor');
    const assistant = new editor.PageStore();
    assistant.start();
    t.after(() => assistant.close());
    const builder = new Page.sourceBuilder();
    builder.root.div('Original');
    const wire = builder.source.toTytx();
    assistant.data.setItem('editing.context',new Bag({run:'editor',source:wire,schema:'{}',mode:'source'}));
    answers.push(tool('assess_request',{decision:'edit',message:'I can edit the Source.'}),
        tool('read_gramlot_doc',{document:'writing-pages',section:'A fixture heading'}),
        tool('edit_source',{operation:'insert',path:'',tag:'div',text:'Hello'}),text('Applied.'));
    assert.match(await assistant.processMessage('Add a greeting',context()),/Editing started/);
    const instruction = JSON.parse(messages[1][0].content);
    assert.equal(instruction.source[0].tag,'div');
    assert.match(messages.at(-1).at(-1).content[0].content,/A fixture section/);
    assert.equal(assistant.data.getItem('editing.active'),true);
    const ack = {run:'editor',index:0,applied:true,source:wire};
    assistant.data.setItem('editing.ack',new Bag({...ack,run:'stale'}));
    assert.equal(answers.length,1);
    assistant.data.setItem('editing.ack',new Bag(ack));
    await new Promise(resolve => setImmediate(resolve));
    assert.equal(assistant.data.getItem('editing.active'),false);
    assert.equal([...assistant.data.getItem('chats.main.messages')].at(-1).value,'Applied.');
    assert.equal(answers.length,0);
});
