import {chromium} from 'playwright';
import assert from 'node:assert/strict';
import {switchSection,openVariant,tab,sourceText} from './hosted-guide.mjs';

const browser = await chromium.launch({executablePath:process.env.CHROME});
try {
    const page = await browser.newPage({viewport:{width:1360,height:840}});
    page.setDefaultTimeout(5400);
    const errors = [];
    page.on('pageerror', e => {errors.push(e.message);console.log(e.message.slice(0,160))});
    // A check after loading would miss a flash of Example before Code or Description.
    await page.addInitScript(() => {
        if (!new URLSearchParams(location.search).get('wrapper')?.includes('gallery')) return;
        function capture() {
            const files = document.getElementById('gallery-sources');
            const panels = files?.parentElement?.closest('gramlot-tab-container');
            const selected = el => el?.shadowRoot?.querySelector('[aria-selected="true"]')?.textContent.trim();
            const panel = selected(panels);
            if (!panel) return requestAnimationFrame(capture);
            window.firstLessonView = panel === 'Code' ? [panel,selected(files)] : [panel];
        }
        requestAnimationFrame(capture);
    });
    await page.goto(process.argv[2]);
    const index = await switchSection(page, 'Base');
    async function check(key,...names) {
        const lesson = await openVariant(index,key);
        for (const name of names) {
            await lesson.getByRole('tab',{name,exact:true,selected:true}).waitFor();
        }
        if (names[0] === 'Code') assert.ok((await sourceText(lesson)).trim().length);
        console.log(key,...names);
        return lesson;
    }
    async function firstView(key,...expected) {
        const lesson = await check(key,...expected);
        const painted = await lesson.locator('html').evaluate(el => new Promise(resolve => {
            const view = el.ownerDocument.defaultView;
            view.requestAnimationFrame(() => resolve(view.firstLessonView));
        }));
        assert.deepEqual(painted,expected,key + ' first visible selection');
        return lesson;
    }
    const first = await check('b01','Example');
    await tab(first,'Code').click();
    await tab(first,'Python').click();
    for (const key of ['c01','c18','c03']) {
        const view = await firstView(key,'Code','Python');
        assert.match(await sourceText(view), /class Page\(/);
    }
    const python = await firstView('e03','Code','Python');
    await tab(python,'Description').click();
    await firstView('e06','Description');
    await check('b01','Description');
    await tab(first,'Code').click();
    await tab(first,'Rust').click();
    const second = await firstView('b02','Code','Rust');
    // The OptionsPane lesson only runs on Python and JavaScript.
    if (process.argv[3] !== 'rs') {
        const advanced = await switchSection(page,'Advanced');
        const withoutRust = await openVariant(advanced,'options-pane');
        await withoutRust.getByRole('tab',{name:'Code',exact:true,selected:true}).waitFor();
        assert.equal(await tab(withoutRust,'Rust').count(),0);
        assert.ok((await sourceText(withoutRust)).trim().length);
        await switchSection(page,'Base');
    }
    await check('e01','Code','Rust');
    await check('b02','Code','Rust');
    await tab(second,'Description').click();
    const back = await check('b01','Description');
    await tab(back,'Code').click();
    const third = await check('b03','Code','Rust');
    await tab(third,'JavaScript').click();
    const other = await check('b12','Code','JavaScript');
    await check('b03','Code','JavaScript');
    await check('b12','Code','JavaScript');
    await tab(other,'Data').click();
    const noData = await check('e01','Code');
    assert.equal(await tab(noData,'Data').count(),0);
    const restored = await check('b02','Code','Data');
    await tab(restored,'Example').click();
    await check('b01','Example');
    for (const key of ['w13','w14','w15']) {
        const variant = await check(key,'Example');
        await variant.locator('#choice input').first().waitFor();
        const tabs = index.locator('.gallery-variant-tabs:visible').getByRole('tab');
        assert.equal(await tabs.count(),3);
        const header = await variant.getByRole('toolbar',{name:'Lesson'}).boundingBox();
        for (const tab of await tabs.all()) {
            const box = await tab.boundingBox();
            assert.ok(box.y + box.height <= header.y + 1, 'Variant tabs belong above the lesson');
        }
        assert.equal(await variant.locator('#gallery-variant').count(),0);
    }
    const last = await check('w15','Example');
    await tab(last,'Code').click();
    await tab(last,'Python').click();
    for (const language of ['Python','JavaScript','Rust','Serverless']) {
        const icon = tab(last,language).locator('img');
        await icon.waitFor();
        assert.match(await icon.getAttribute('src'), /^data:image\/svg\+xml;base64,/);
    }
    const previous = await sourceText(last);
    const changed = await check('w13','Code','Python');
    const text = await sourceText(changed);
    assert.match(text, /class Page\(/);
    assert.notEqual(text, previous);
    const menus = await check('menu-02','Code','Python');
    await tab(menus,'Example').click();
    const header = await menus.getByRole('toolbar',{name:'Lesson'}).boundingBox();
    for (const name of ['Menus','Toolbars and slotbars','Icons']) {
        const box = await tab(index,name).boundingBox();
        assert.ok(box.y + box.height <= header.y + 1, name+' must be above the lesson');
    }
    const inner = await tab(menus,'Open a menu').boundingBox();
    assert.ok(inner.y > header.y + header.height);
    await page.reload();
    await switchSection(page,'Base');
    await check('b01','Example');
    assert.deepEqual(errors,[]);
} finally { await browser.close(); }
