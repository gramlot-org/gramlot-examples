import test from 'node:test';
import assert from 'node:assert/strict';
import {Bag} from '@gramlot/gramlot/page';

const page = new URL('../src/gramlot_examples/advanced_gallery/pages/92-chat/01-echo.js', import.meta.url);
const {PageStore} = await import(page);

class Recording extends PageStore {
    parts = [];
    // Keep the content of the last assistant message after each change made on the store path.
    async runSync(function_, ...args) {
        const result = await super.runSync(function_, ...args);
        const last = [...this.data.getItem('chats.main.messages')].at(-1);
        if (last?.attr.role === 'assistant') this.parts.push(last.value);
        return result;
    }
}

test('the echo shows the reply in parts, then the whole text as the final content', async t => {
    const store = new Recording();
    store.start();
    t.after(() => store.close());
    const request = new Bag({id:'r1', action:'send', text:'Hello world', attachments:new Bag()});
    store.chatRequest(null, {chatId:'main', request});
    while (store.data.getItem('chats.main.response.id') !== 'r1') await new Promise(resolve => setTimeout(resolve, 50));
    assert.deepEqual([...store.data.getItem('chats.main.messages')].map(node => node.value), ['Hello world', 'Hello world']);
    assert.deepEqual(store.parts.filter((part, index) => part !== store.parts[index - 1]), ['', 'Hello', 'Hello world']);
    assert.equal(store.data.getItem('chats.main.response.accepted'), true);
    assert.equal(store.data.getItem('chats.main.feedback'), '');
});
