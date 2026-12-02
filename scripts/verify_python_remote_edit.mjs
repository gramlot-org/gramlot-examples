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
    await page.goto(new URL('/gallery/', origin).href);
    const catalogue = page.frameLocator('#catalogue-gallery');
    await catalogue.getByRole('searchbox').fill(original);
    await catalogue.locator('#gallery-navigation-tree').getByText(original, {exact: true}).click();
    const preview = catalogue.locator('#preview-single');
    const lesson = catalogue.frameLocator('#frame-single');
    await lesson.getByRole('heading', {name: original, exact: true}).waitFor();
    await preview.getByRole('tab', {name:'Code', exact:true}).click();
    const tabs = preview.locator('#code-tabs-single');
    const editor = tabs.locator('#code-e01');
    await editor.locator('.cm-content').waitFor();
    return {page, preview, lesson, tabs, editor};
}

async function compareLanguages(tabs) {
    const sources = [];
    for (const language of ['JavaScript', 'Rust']) {
        await tabs.getByRole('tab', {name:language, exact:true}).click();
        const source = tabs.locator('pre:visible code').first();
        sources.push(await source.innerText());
        assert.equal(await source.evaluate(node => node.isContentEditable), false);
    }
    await tabs.getByRole('tab', {name:'Python', exact:true}).click();
    return sources;
}

async function save(view, content, heading) {
    const text = view.editor.locator('.cm-content');
    await text.click();
    await text.press('ControlOrMeta+a');
    await view.page.keyboard.insertText(content);
    await view.preview.getByRole('button', {name:'Save', exact:true}).click();
    await view.preview.getByText('Saved. Preview reloaded from its initial state.', {exact:true}).waitFor();
    await view.preview.getByRole('tab', {name:'Example', exact:true}).click();
    await view.lesson.getByRole('heading', {name:heading, exact:true}).waitFor();
    await view.preview.getByRole('tab', {name:'Code', exact:true}).click();
}

try {
    const enabled = await openLesson(origins[0]);
    const comparisons = await compareLanguages(enabled.tabs);
    const source = await enabled.editor.evaluate(element => element.editor.view.state.doc.toString());
    assert.ok(source.includes(original));
    try {
        await save(enabled, source.replace(original, changed), changed);
        assert.deepEqual(await compareLanguages(enabled.tabs), comparisons);
        const disabled = await openLesson(origins[1]);
        await disabled.preview.getByText('Read only: remote editing is disabled.', {exact: true}).waitFor();
        const readonly = disabled.editor.locator('.cm-content');
        assert.equal(await readonly.getAttribute('aria-readonly'), 'true');
        await readonly.click();
        await readonly.press('Backspace');
        assert.equal(await disabled.editor.evaluate(element => element.editor.view.state.doc.toString()), source);
        assert.equal(await disabled.preview.getByRole('button', {name:'Save', exact:true}).isVisible(), false);
        await disabled.page.close();
    } finally {
        await save(enabled, source, original);
    }
    await enabled.page.close();
    console.log('Python edit, preview reload, unchanged comparison sources, read-only isolation and restore passed.');
} finally {
    await browser.close();
}
