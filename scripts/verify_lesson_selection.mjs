import {chromium} from 'playwright';
import assert from 'node:assert/strict';
import {switchSection,openVariant,tab,sourceText} from './hosted-guide.mjs';

const browser = await chromium.launch({executablePath:process.env.CHROME});
try {
    const page = await browser.newPage({viewport:{width:1360,height:840}});
    page.setDefaultTimeout(5400);
    const errors = [];
    page.on('pageerror', e => {errors.push(e.message);console.log(e.message.slice(0,160))});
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
    const first = await check('b01','Example');
    await tab(first,'Code').click();
    await tab(first,'Rust').click();
    const second = await check('b02','Code','Rust');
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
    await page.reload();
    await switchSection(page,'Base');
    await check('b01','Example');
    assert.deepEqual(errors,[]);
} finally { await browser.close(); }
