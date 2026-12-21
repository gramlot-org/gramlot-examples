// Compare every group, lesson and variant in the hosted Base guide.
import assert from 'node:assert/strict';
import {chromium} from 'playwright';
import {guide} from '../src/gramlot_examples/gallery/guide.js';
import {languages,lookup,verifyIndex} from './hosted-guide.mjs';

const origins = process.argv.slice(2);
assert.equal(origins.length, languages.length);
const browser = await chromium.launch({executablePath:process.env.CHROME});
try {
    const section = guide.find(s=>s.mount==='gallery');
    const lists = await Promise.all(origins.map(async (origin,i) => {
        const page = await browser.newPage();
        page.setDefaultTimeout(10000);
        try {
            await page.goto(new URL('/gallery/',origin).href);
            const entries = await verifyIndex(page,section,languages[i]);
            const rows = page.locator('[role=treeitem]');
            for (const group of section.groups) {
                const branch = rows.and(page.locator('[data-path="'+group.key+'"]'));
                if (await branch.getAttribute('aria-expanded')!=='true') await branch.press('ArrowRight');
                for (const item of entries.filter(e=>e.group===group)) {
                    const path = group.key+'.'+item.variants[0].key;
                    const row = page.locator('[data-path="'+path+'"] > .row > .caption');
                    assert.equal(await row.innerText(),item.page.title);
                }
            }
            const indent = await page.locator('[role=treeitem] > ul[role=group]').first()
                .evaluate(group=>getComputedStyle(group).paddingInlineStart);
            assert.equal(indent,'20px',origin+' native Base branch indentation');
            const sieve=lookup('sieve');
            await page.goto(new URL('/'+sieve.section.mount+'/',origin).href);
            const search=page.getByRole('searchbox');
            for (const query of ['Crivello','Eratostene','Prime sieve','Sieve of Eratosthenes']) {
                await search.fill(query);
                await page.locator('[data-path$=".sieve"] > .row > .caption').filter({hasText:sieve.page.title}).waitFor();
                await search.fill('no-such-sieve-example');
                await page.getByText('No matches',{exact:true}).waitFor();
            }
            return entries.flatMap(e=>e.variants.map(v=>[v.key,v.title]));
        } finally {await page.close();}
    }));
    assert.deepEqual(lists[1],lists[0]);
    assert.deepEqual(lists[2],lists[0]);
    console.log(lists[0].length,'Base variants in the same order on all three servers.');
} finally {await browser.close();}
