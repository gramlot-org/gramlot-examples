// Tutorial lessons live in Examples. Check both teaching groups and all Advanced entries.
import assert from 'node:assert/strict';
import {chromium} from 'playwright';
import {guide} from '../src/gramlot_examples/gallery/guide.js';
import {languages, openVariant, verifyIndex, verifyCode, sourceText, tab} from './hosted-guide.mjs';

const origins = process.argv.slice(2);
assert.equal(origins.length,languages.length);
const browser = await chromium.launch({executablePath:process.env.CHROME});
try {
    for (const [i,origin] of origins.entries()) {
        const language = languages[i];
        const page = await browser.newPage({viewport:{width:1440,height:900}});
        page.setDefaultTimeout(12000);
        try {
            for (const mount of ['examples_gallery','advanced_gallery']) {
                const section = guide.find(s=>s.mount===mount);
                await page.goto(new URL('/'+mount+'/',origin).href);
                const entries = await verifyIndex(page,section,language);
                const keys = entries.flatMap(e=>e.variants.map(v=>v.key));
                assert.equal(new Set(keys).size,keys.length);
                assert.equal(keys.length, mount==='examples_gallery' ? 7 : (language==='Rust' ? 11 : 12));
                if (mount==='examples_gallery') assert.deepEqual(keys.filter(k=>k.startsWith('tutorial-')),
                    ['tutorial-01','tutorial-02','tutorial-03','tutorial-04']);
                for (const key of keys) {
                    const lesson=await openVariant(page,key);
                    await verifyCode(lesson,language,key);
                    if (key==='system-monitor-01') {
                        await tab(lesson,'Python').click();
                        assert.match(await sourceText(lesson), /import psutil/);
                        // Keep the host language selected for the next lesson.
                        await tab(lesson, language).click();
                        await lesson.getByRole('tab', {name:language, exact:true, selected:true}).waitFor();
                    }
                    if (key==='options-pane') await tab(lesson,'Logic').waitFor();
                }
                console.log(language,section.title,keys.length,'ordered variants and sources passed');
            }
        } finally {await page.close();}
    }
} finally {await browser.close();}
