/** Exercise each PageStore lesson through the real advanced gallery.
 * Example: node scripts/verify_pagestore_gallery_parity.mjs Python=http://localhost:8041 JavaScript=http://localhost:8058 Rust=http://localhost:8061
 */
import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import {chromium} from 'playwright';

const extensions = {Python: 'py', JavaScript: 'js', Rust: 'rs'};
const sources = new URL('../src/gramlot_examples/trials/page_store/pages/90-page_store/', import.meta.url);
const lessons = [
    ['pagestore-01', 'Bidirectional Bag binding', ['01_bidirectional']],
    ['pagestore-02', 'Publish a customer request', ['02_customer_lookup']],
    ['pagestore-03', 'Publish from a page family', ['03_family', '02_customer_lookup', '04_nested_branch']],
    ['pagestore-04', 'Publish to another page', ['05_cross_page', '02_customer_lookup']],
];

async function text(frame, id, expected) {
    const target = frame.locator('#' + id);
    await target.filter({hasText: expected}).waitFor();
    assert.equal(await target.textContent(), expected);
}

async function load(frame, key, name, id = key) {
    await frame.locator('#customer-key input').fill(key);
    await frame.locator('#load-customer').click();
    await text(frame, 'customer-name', name);
    await text(frame, 'loaded-key', id);
    // The previous successful request can still show "loaded" until this key arrives.
    await text(frame, 'customer-status', key === '99' ? 'error' : 'loaded');
    if (key === '99') await text(frame, 'customer-error', 'Customer not found');
    else {
        await text(frame, 'event-customer-name', name);
        assert.equal(await frame.locator('#customer-error').textContent(), '');
    }
}

async function checkOrder(order) {
    for (const [field, mirror, amount, total] of [
        ['quantity', 'mirror-quantity', '5', 62.5],
        ['mirror-quantity', 'quantity', '3', 37.5],
        ['quantity', 'mirror-quantity', '-1', 37.5],
        ['quantity', 'mirror-quantity', '4', 50],
    ]) {
        const input = order.locator('#' + field + ' input');
        await input.click();
        await input.press('ControlOrMeta+a');
        await input.pressSequentially(amount);
        await input.blur();
        await text(order, 'status', amount === '-1' ? 'Enter a non-negative whole quantity' : 'Calculated on the server');
        await order.locator('#total').filter({hasText: String(total)}).waitFor();
        assert.equal(Number(await order.locator('#total').textContent()), total);
        assert.equal(await order.locator('#' + mirror + ' input').inputValue(), amount);
    }
}

async function openChild(context, link) {
    const pending = context.waitForEvent('page');
    await link.click();
    const child = await pending;
    await text(child, 'customer-status', 'unset');
    return child;
}

async function checkFamily(context, family) {
    const direct = family.frameLocator('#direct-customer');
    const nested = family.frameLocator('#customer-branch').frameLocator('#nested-customer');
    await load(direct, '1', 'Mario Rossi');
    await load(nested, '2', 'Anna Bianchi');
    const popup = await openChild(context, family.locator('#open-family-window'));
    const child = await openChild(context, nested.locator('#open-connected-copy'));
    const leaf = await openChild(context, child.locator('#open-connected-copy'));
    await load(popup, '2', 'Anna Bianchi');
    await load(child, '1', 'Mario Rossi');
    await load(leaf, '2', 'Anna Bianchi');
    await load(leaf, '99', 'Anna Bianchi', '2');
    await text(direct, 'customer-name', 'Mario Rossi');
    await text(nested, 'customer-name', 'Anna Bianchi');
    const ids = await Promise.all([direct, nested, popup, child, leaf].map(frame => frame.locator('#current-page-id input').inputValue()));
    assert(ids.every(Boolean));
    assert.equal(new Set(ids).size, ids.length);
    const closed = leaf.waitForEvent('close');
    await child.close();
    await closed;
    await load(direct, '2', 'Anna Bianchi');
    assert.equal(popup.isClosed(), false);
    return popup;
}

async function checkCrossPage(browser, context, cross) {
    const recipient = cross.frameLocator('#recipient-page');
    await text(recipient, 'customer-status', 'unset');
    const recipientId = await recipient.locator('#current-page-id input').inputValue();
    const sender = await openChild(context, cross.locator('#open-sender'));
    const senderId = await sender.locator('#current-page-id input').inputValue();
    assert.notEqual(senderId, recipientId);
    await sender.locator('#cross-page-controls > summary').click();
    async function publish(target, key, result) {
        await sender.locator('#target-page-id input').fill(target);
        await sender.locator('#customer-key input').fill(key);
        await sender.locator('#load-on-recipient').click();
        await sender.locator('#delivery-status').filter({hasText: result}).waitFor();
    }
    for (const [key, name] of [['1', 'Mario Rossi'], ['99', 'Mario Rossi']]) {
        await publish(recipientId, key, 'Accepted');
        await text(recipient, 'customer-status', key === '99' ? 'error' : 'loaded');
        await text(recipient, 'customer-name', name);
        await text(recipient, 'sender-page-id', senderId);
        await text(sender, 'event-customer-name', name);
        await text(sender, 'event-store-id', recipientId);
    }
    await text(recipient, 'customer-error', 'Customer not found');
    await publish('unknown-recipient', '2', 'page_expired');
    const foreign = await browser.newPage();
    try {
        await foreign.goto(await cross.locator('#recipient-page').evaluate(element => element.src));
        await text(foreign, 'customer-status', 'unset');
        await publish(await foreign.locator('#current-page-id input').inputValue(), '2', 'page_expired');
        await text(foreign, 'customer-status', 'unset');
    } finally {
        await foreign.close();
    }
    await publish(recipientId, '2', 'Accepted');
    await text(recipient, 'customer-name', 'Anna Bianchi');
    await text(sender, 'event-customer-key', '2');
    await text(sender, 'event-store-id', recipientId);
    await text(sender, 'customer-status', 'unset');
    assert.equal(await sender.locator('#customer-name').textContent(), '');
    assert.equal(await recipient.locator('#event-customer-name').textContent(), '');
    assert.equal(await recipient.locator('#customer-error').textContent(), '');
    return sender;
}

async function checkCode(catalogue, key, files, running) {
    const preview = catalogue.locator('#preview-' + key);
    await preview.getByRole('tab', {name: 'Code', exact: true}).click();
    const code = preview.locator('#code-tabs-' + key);
    await code.getByRole('tab', {name: running, exact: true, selected: true}).waitFor();
    for (const [language, extension] of Object.entries(extensions)) {
        const languageTab = code.getByRole('tab', {name: language, exact: true});
        assert.equal(await languageTab.count(), 1, running + ' is missing the ' + language + ' source for ' + key);
        await languageTab.click();
        for (const stem of files) {
            const name = stem + '.' + extension;
            if (files.length > 1) {
                const fileTab = code.getByRole('tab', {name, exact: true});
                assert.equal(await fileTab.count(), 1, running + ' is missing ' + name + ' in ' + key);
                await fileTab.click();
            }
            const expected = await readFile(new URL(name, sources), 'utf8');
            const readable = language === running && stem === files[0]
                ? code.locator('gramlot-code-mirror:visible') : code.locator('pre:visible code');
            await readable.waitFor();
            const actual = await readable.evaluate(async el => {
                if (el.localName === 'gramlot-code-mirror') {
                    await el.ready;
                    return el.editor.view.state.doc.toString();
                }
                return el.textContent;
            });
            assert.equal(actual, expected, name + ' in ' + running);
        }
    }
    await preview.getByRole('tab', {name: 'Example', exact: true}).click();
}

async function verify(browser, running, url) {
    const context = await browser.newContext({viewport: {width: 1536, height: 960}});
    const errors = [], sockets = [], popups = [], lessonScripts = [], codeFailures = [];
    context.on('request', request => {
        const path = new URL(request.url()).pathname;
        if (request.resourceType() === 'script' && path.includes('/90-page_store/')) lessonScripts.push(path);
    });
    context.on('page', page => {
        page.on('pageerror', error => errors.push(error.message));
        page.on('websocket', socket => sockets.push(new URL(socket.url()).searchParams.get('pageId')));
    });
    context.setDefaultTimeout(15000);
    try {
        const page = await context.newPage();
        await page.goto(new URL('/advanced_gallery/', url).href);
        const catalogue = page.frameLocator('#catalogue-advanced_gallery');
        await catalogue.getByRole('searchbox').waitFor();
        const workspaceSockets = sockets.length;
        assert(workspaceSockets <= 1, 'the index can own one primary socket');
        for (const [key, title, files] of lessons) {
            const previous = sockets.length;
            await catalogue.getByRole('searchbox').fill(title);
            await catalogue.locator('#gallery-navigation-tree').getByText(title, {exact: true}).click();
            const example = catalogue.frameLocator('#frame-' + key);
            if (key === 'pagestore-01') await example.locator('#status').filter({hasText: /Ready|Calculated/}).waitFor();
            if (key === 'pagestore-02') await text(example, 'customer-status', 'unset');
            if (key === 'pagestore-03') await text(example.frameLocator('#direct-customer'), 'customer-status', 'unset');
            if (key === 'pagestore-04') await text(example.frameLocator('#recipient-page'), 'customer-status', 'unset');
            // A Worker-only index has no socket. Its independent server lesson owns the family connection.
            const connected = sockets.length;
            assert.equal(connected - previous, workspaceSockets ? 0 : 1, key + ' connects once at its family root');
            if (!workspaceSockets) {
                const pageId = await example.locator('html').evaluate(el => el.ownerDocument.defaultView.gramlot.pageId);
                assert.equal(sockets.at(-1), pageId, 'the lesson is the primary page for this socket');
            }
            if (key === 'pagestore-01') await checkOrder(example);
            if (key === 'pagestore-02') {
                await load(example, '1', 'Mario Rossi');
                await load(example, '2', 'Anna Bianchi');
                await load(example, '99', 'Anna Bianchi', '2');
                await load(example, '1', 'Mario Rossi');
            }
            if (key === 'pagestore-03') popups.push(await checkFamily(context, example));
            if (key === 'pagestore-04') popups.push(await checkCrossPage(browser, context, example));
            try {
                await checkCode(catalogue, key, files, running);
            } catch (error) {
                codeFailures.push(new Error(running + ' / ' + title + ' / Code', {cause: error}));
            }
            assert.deepEqual(errors, []);
            assert.equal(sockets.length, connected, key + ' opened an additional socket during its interactions');
            console.log(running, title, 'operations passed');
        }
        assert.equal(new Set(sockets).size, sockets.length, 'each family primary opens exactly one socket');
        const closes = popups.map(popup => popup.waitForEvent('close'));
        await page.close();
        await Promise.all(closes);
        assert.deepEqual(lessonScripts, [], 'the browser only receives the authored Source');
        if (codeFailures.length) throw new AggregateError(codeFailures, 'Code comparison failed');
        console.log(running, 'four lessons and three source languages passed;', sockets.length, 'primary socket(s), zero sockets from descendants');
    } finally {
        await context.close();
    }
}

const targets = process.argv.slice(2);
assert(targets.length, 'Pass each host as Python=URL, JavaScript=URL or Rust=URL.');
const browser = await chromium.launch({executablePath: process.env.CHROME});
try {
    for (const target of targets) {
        const [language, url] = target.split('=');
        assert(Object.hasOwn(extensions, language), target);
        await verify(browser, language, url);
    }
} finally {
    await browser.close();
}
