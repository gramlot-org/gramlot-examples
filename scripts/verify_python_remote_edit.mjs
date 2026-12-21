// Verify against a disposable editable Python gallery and a separate read-only instance.
import assert from 'node:assert/strict';
import {chromium} from 'playwright';

const origins = process.argv.slice(2);
assert.equal(origins.length, 2, 'Pass the editable and read-only Python gallery origins.');
for (const origin of origins) assert.ok(['127.0.0.1', 'localhost', '[::1]'].includes(new URL(origin).hostname));

const original = 'Hello, Gramlot!';
const changed = 'Hello from the local Python editor!';
const browser = await chromium.launch({executablePath: process.env.CHROME});

async function openLesson(origin) {
    const page = await browser.newPage({viewport: {width: 1440, height: 900}});
    await page.goto(new URL('/gallery/00-html_svg/01-html_basics/01-hello_world?wrapper=data,gallery', origin).href);
    await page.getByRole('heading', {name:original, exact:true}).waitFor();
    await page.getByRole('tab', {name:'Code', exact:true}).click();
    await page.getByRole('tab', {name:'Python', exact:true}).click();
    const editor = page.locator('gramlot-code-mirror:visible');
    await editor.locator('.cm-content').waitFor();
    return {page, editor};
}

const read = editor => editor.evaluate(element => element.editor.view.state.doc.toString());

async function compareLanguages({page, editor}) {
    const sources = [];
    for (const language of ['JavaScript', 'Rust']) {
        await page.getByRole('tab', {name:language, exact:true}).click();
        const text = editor.locator('.cm-content');
        await text.waitFor();
        assert.equal(await text.getAttribute('aria-readonly'), 'true');
        const source = await read(editor);
        assert.ok(source.includes(original));
        await text.click();
        await text.press('Backspace');
        assert.equal(await read(editor), source);
        sources.push(source);
    }
    await page.getByRole('tab', {name:'Python', exact:true}).click();
    return sources;
}

async function save({page, editor}, content, heading) {
    const text = editor.locator('.cm-content');
    await text.click();
    await text.press('ControlOrMeta+a');
    await page.keyboard.insertText(content);
    await Promise.all([
        page.waitForEvent('framenavigated', frame => frame === page.mainFrame()),
        page.getByRole('button', {name:'Save', exact:true}).click(),
    ]);
    await page.getByRole('heading', {name:heading, exact:true}).waitFor();
    await page.getByRole('tab', {name:'Code', exact:true}).click();
    await page.getByRole('tab', {name:'Python', exact:true}).click();
    await editor.locator('.cm-content').waitFor();
    assert.equal(await read(editor), content);
}

try {
    const enabled = await openLesson(origins[0]);
    const comparisons = await compareLanguages(enabled);
    const source = await read(enabled.editor);
    assert.ok(source.includes(original));
    try {
        await save(enabled, source.replace(original, changed), changed);
        assert.deepEqual(await compareLanguages(enabled), comparisons);
        const disabled = await openLesson(origins[1]);
        const readonly = disabled.editor.locator('.cm-content');
        assert.equal(await readonly.getAttribute('aria-readonly'), 'true');
        await readonly.click();
        await readonly.press('Backspace');
        assert.equal(await read(disabled.editor), source);
        assert.equal(await disabled.page.getByRole('button', {name:'Save', exact:true}).isVisible(), false);
        await disabled.page.close();
    } finally {
        await save(enabled, source, original);
    }
    await enabled.page.close();
    console.log('Python edit, preview reload, unchanged comparison sources, read-only isolation and restore passed.');
} finally {
    await browser.close();
}
