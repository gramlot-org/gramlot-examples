/** Exercise every mounted guide variant in every configured language. */
import {gridBehaviors} from './grid-behaviors.mjs';
import assert from 'node:assert/strict';
import {readFileSync, appendFileSync} from 'node:fs';
import {join} from 'node:path';
import {chromium} from 'playwright';
import MarkdownIt from '@gramlot/gramlot/markdown';
import {galleryLocalizer} from '../src/gramlot_examples/gallery/localized.js';
import {guide, lessons} from '../src/gramlot_examples/gallery/guide.js';

const root = 'src/gramlot_examples';
const read = file => readFileSync(join(root, file), 'utf8').trim();
const {sourceLanguage, languages} = JSON.parse(read('resources/localization/config.json'));
const locales = [sourceLanguage, ...languages];
const translations = new Map(read('resources/localization/localization.jsonl').split('\n')
    .filter(Boolean).map(line => JSON.parse(line)).filter(row => row.dict === sourceLanguage && !row.context)
    .map(row => [row.key,row]));
const markdown = new MarkdownIt({html:true});
const [runtime, origin, report] = process.argv.slice(2);
const cases = guide.flatMap(section => section.groups.flatMap(group => group.pages
    .filter(page => !page.runtimes || page.runtimes.includes(runtime))
    .flatMap(page => page.variants.map(key => ({...lessons.get(key), heading:page.title})))));
assert.equal(cases.length, {py:185,js:185,rs:184}[runtime]);
assert.equal(new Set(cases.map(item => item.path)).size, cases.length);
assert.equal(new Set(locales).size, 9);
const clean = value => value.replace(/\s+/gu,' ').trim();
function match(label, actual, expected) {
    if (!expected || !actual || clean(actual) !== clean(expected)) {
        throw Error(label + ' mismatch: ' + JSON.stringify([actual?.slice(0,120), expected?.slice(0,120)]));
    }
}
async function checkDiagnosis(page, lang) {
    const lookup = galleryLocalizer(lang);
    const tr = (key, values = {}) => {
        const template = lang === 'en' ? key : lookup(key+'::[en]');
        assert.ok(template, lang+' '+key);
        return template.replace(/\{(\w+)\}/g, (_, field) => values[field]);
    };
    const expected = tr('{count} measures in the order {roles}', {count:4, roles:'open, high, low, close'});
    const candles = tr('The chart type {chart} needs {expected}; received {count}.',
        {chart:tr('Candlestick'), expected, count:3});
    const bars = tr('The chart type {chart} needs at least one measure.', {chart:tr('Bars')});
    for (const [type, field, value, message] of [
        ['candlestick','close','close',candles], ['bar','measures','open,close',bars]
    ]) {
        const control = page.locator('select#diagnosis-'+field);
        const chart = page.locator('gramlot-chart-'+type);
        assert.equal(await chart.count(), 1, type);
        const notice = chart.locator('.chart-notice');
        await chart.locator('svg:visible').first().waitFor();
        assert.equal(await control.inputValue(), value);
        await control.selectOption({value:''});
        await notice.waitFor();
        const text = await notice.locator('.chart-notice-text').textContent();
        assert.equal(text, message);
        assert.doesNotMatch(text, /Wykres „Wykres świecowy”|مخطط مخطط/);
        await notice.getByRole('button',{name:tr('More info'),exact:true}).click();
        const dialog = chart.locator('dialog[open]');
        await dialog.getByText(tr('How to fix it'),{exact:true}).waitFor();
        await page.keyboard.press('Escape');
        await dialog.waitFor({state:'hidden'});
        await control.selectOption({value});
        await notice.waitFor({state:'hidden'});
        await chart.locator('svg:visible').first().waitFor();
        console.log(runtime, lang, field, text, 'dialog and recovery passed');
    }
}

async function check(page, item, lang) {
    const [mount,...parts] = item.path.split('/');
    const name = parts.pop();
    const base = join(mount === 'gallery' ? '' : mount, 'pages', ...parts, name);
    const card = JSON.parse(read(base + '.json'));
    const original = lang === sourceLanguage;
    const translate = text => original ? text : translations.get(text)?.[lang];
    let body = read(original ? base+'.md' : join(base+'_md_localized',lang,name+'.md'));
    if (original || runtime !== 'rs') {
        for (const prefix of ['# '+card.title+'\n','**Try this:** '+card.description,card.description]) {
            if (body.startsWith(prefix)) body = body.slice(prefix.length).trim();
        }
    }
    // When the English source repeats only the card, the wrapper gives a Code hint.
    if (!body && original) body = 'Open Code to compare the source with the result in Example.';
    assert.ok(body);
    const url = new URL('/'+item.path+'?wrapper=data,gallery&lang='+lang,origin);
    const response = await page.goto(url.href,{waitUntil:'domcontentloaded'});
    assert.ok(response.ok(), 'HTTP '+response.status());
    assert.equal(new URL(page.url()).pathname,url.pathname);
    await page.waitForFunction(() => ['started','failed'].includes(window.gramlot?.state));
    assert.equal(await page.evaluate(() => window.gramlot.state),'started');
    assert.equal(await page.locator('html').getAttribute('lang'),lang);
    const fixture = {
        w10:['exact','9007199254740993.25'],
        w11:['date','2026-10-16T00:00:00.000Z'],
        w12:['time','1970-01-01T09:30:00.000Z'],
        w17:['date','2026-10-16T00:00:00.000Z'],
        l03:['date','2026-10-18T00:00:00.000Z'],
        l05:['appointment','2026-10-18T00:00:00.000Z'],
    }[item.key];
    if (fixture) {
        const [field, expected] = fixture;
        const actual = await page.evaluate(field => {
            const value = window.gramlot.data.getItem(field);
            if (field === 'exact') return typeof value === 'object' ? value.toString() : null;
            return value instanceof Date ? value.toISOString() : null;
        },field);
        assert.equal(actual,expected,field + ' must keep its type and value');
    }
    const header = page.locator('.gallery-lesson-header:visible').first();
    await header.waitFor();
    const title = header.locator('h2');
    match('heading',await title.textContent(),translate(item.heading));
    match('title',await title.getAttribute('title'),translate(card.title));
    match('description',await header.locator('p').textContent(),translate(card.description));
    if (item.key === 'code_mirror_options') {
        await page.locator('#demo-editor .cm-content').waitFor();
        await page.locator('.gramlot-editor-options-button button').click();
        const dialog = page.locator('gramlot-dialog dialog[open]');
        await dialog.waitFor();
        await page.locator('gramlot-dialog .gramlot-editor-settings').waitFor();
        assert.equal(await page.evaluate(() => window.gramlot.data.getItem('editorDemo.document.optionsOpen')),true);
        await page.keyboard.press('Escape');
        await dialog.waitFor({state:'hidden'});
    }
    if (item.key === 'html_editor') {
        const preview = page.locator('gramlot-html-preview iframe');
        await preview.waitFor({state:'attached'});
        assert.equal(await preview.getAttribute('sandbox'),'');
        const doc = await preview.getAttribute('srcdoc');
        assert.ok(doc.includes('document.body.dataset.executed'));
        assert.equal(await preview.contentFrame().locator('body').getAttribute('data-executed'),null);
    }
    if (item.key === 'chart-types-11') await checkDiagnosis(page, lang);
    if (original && item.key === 'grid-invoice-picker') {
        await gridBehaviors[item.key](page);
    }
    const tab = page.getByRole('tab').nth(1);
    await tab.click();
    if (runtime === 'rs') {
        const pre = page.locator('pre:visible').first();
        await pre.waitFor();
        assert.ok((await pre.textContent()).trim() === body,'Rust Markdown mismatch');
    } else {
        const view = page.locator('.example-page:visible').first();
        await view.waitFor();
        await view.locator(':scope > *').first().waitFor({state:'attached'});
        const [actual,expected] = await view.evaluate((node,html) => [
            node.textContent, new DOMParser().parseFromString(html,'text/html').body.textContent,
        ],markdown.render(body));
        match('rendered Markdown',actual,expected);
    }
}
const browser = await chromium.launch();
let failed = 0;
try {
    for (const lang of locales) {
        const queue = [...cases];
        const start = failed;
        await Promise.all(Array.from({length:4},async () => {
            const context = await browser.newContext({locale:'en-US',viewport:{width:1440,height:940}});
            try {
                while (queue.length) {
                    const item = queue.shift();
                    const errors = new Set();
                    let sandboxBlocks = 0;
                    const page = await context.newPage();
                    page.setDefaultTimeout(15000);
                    page.on('pageerror', e => errors.add(e.message));
                    page.on('console', m => {
                        if (m.type() !== 'error') return;
                        // This specific negative test puts a script in the sandbox on purpose.
                        if (item.key === 'html_editor' && m.text().startsWith("Blocked script execution in 'about:srcdoc' because the document's frame is sandboxed") &&
                            m.text().includes('allow-scripts')) { sandboxBlocks++; return; }
                        errors.add(m.text().slice(0,220));
                    });
                    page.on('response', r => {
                        if (r.status()>=400) errors.add(r.status()+' '+new URL(r.url()).pathname);
                    });
                    try { await check(page,item,lang); }
                    catch (e) { errors.add(e.message.slice(0,400)); }
                    finally { await page.close(); }
                    const result = {runtime,lang,key:item.key,path:item.path,sandboxBlocks,errors:[...errors]};
                    appendFileSync(report,JSON.stringify(result)+'\n');
                    if (errors.size && ++failed <= 15) console.error(result);
                }
            } finally { await context.close(); }
        }));
        console.log(runtime,lang,cases.length,'lessons, failures',failed-start);
    }
} finally { await browser.close(); }
assert.equal(failed,0);
