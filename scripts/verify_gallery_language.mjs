import {readFileSync} from 'node:fs';
import assert from 'node:assert/strict';
import {chromium} from 'playwright';

async function verifySearch(page, origin) {
    await page.goto(new URL('/?lang=it', origin).href);
    await page.locator('#gallery-sections').click();
    await page.getByText('Avanzati', {exact:true}).filter({visible:true}).first().click();
    await page.frameLocator('iframe[src*="/advanced_gallery/"]').first().locator('html[lang=it]').waitFor();
    await page.locator('#gallery-sections').filter({hasText:'Avanzati'}).waitFor();
    console.log(origin, 'Italian section Avanzati passed');
    const path = '/gallery/00-html_svg/01-html_basics/01-hello_world';
    for (const query of ['你好，Gramlot！', '包含文本和列表的首页', 'e01', 'heading', '概览']) {
        await page.goto(new URL('/?lang=zh', origin).href);
        const search = page.locator('#gallery-search input');
        await search.waitFor();
        const keys = await page.evaluate(() => gramlot.data.getItem('multiframe.searchIndex')
            .getNodes().map(row => row.attr.key));
        const count = new Set(keys).size;
        console.log('Search index', keys.length, 'rows,', count, 'distinct destinations');
        assert.equal(count, keys.length);
        if (process.env.EXPECTED_TARGETS) {
            assert.equal(count, Number(process.env.EXPECTED_TARGETS));
            assert.equal(keys.filter(key => key.includes('/gallery/05-grid/20_invoice_picker')).length, 1);
        }
        await search.click();
        if (query === 'e01') {
            await search.fill('zzzzxyz-nothing');
            await page.locator('#gallery-search [role=status]:visible').waitFor();
            await page.getByText('没有结果', {exact:true}).first().waitFor();
            console.log('Chinese empty search message passed');
        }
        await search.fill(query);
        const options = page.locator('[role=option]:visible');
        const result = options.filter({hasText:query === '概览' ? query :
            '你好，Gramlot！ · e01 · 包含文本和列表的首页'}).first();
        await result.waitFor();
        assert.ok(!(await result.innerText()).includes('::['));
        console.log('visible option', query, await result.innerText());
        if (query === '概览') continue;
        const opened = page.waitForEvent('framenavigated', frame => frame.url().includes(path));
        await result.click();
        const lesson = await opened;
        assert.equal(new URL(lesson.url()).pathname, path);
        assert.equal(new URL(lesson.url()).searchParams.get('wrapper'), 'data,gallery');
        await lesson.locator('body').getByText(/Gramlot/).first().waitFor({state:'visible'});
        assert.equal(new URL(lesson.url()).searchParams.get('lang'), 'zh');
        await lesson.locator('html[lang=zh][dir=ltr]').waitFor();
        const index = lesson.parentFrame();
        assert.equal(new URL(index.url()).searchParams.get('lang'), 'zh');
        await index.locator('html[lang=zh]').waitFor();
        console.log('opened', query, index.url(), lesson.url());
        if (query === 'e01') {
            await lesson.getByRole('tab', {name:'说明', exact:true}).click();
            await lesson.getByText(/继承自 Gramlot/).first().waitFor();
            assert.equal(await lesson.getByText(/inherits from Gramlot/).count(), 0);
            console.log('Chinese lesson body visible');
        }
    }
    console.log(origin, 'translated search and lesson navigation passed');
}

async function verifyResources(page, origin) {
    for (const language of ['it','es','fr','de','ar','zh','pl','pt']) {
        const path = '00-html_svg/01-html_basics/02-data_bindings';
        const expected = readFileSync(new URL('../src/gramlot_examples/pages/' + path +
            '_md_localized/' + language + '/02-data_bindings.md', import.meta.url), 'utf8').trim();
        await page.goto(new URL('/gallery/' + path + '?wrapper=data,gallery&lang=' + language, origin).href);
        await page.getByRole('tab').nth(1).click();
        if (process.env.GALLERY_RUNTIME === 'rs') {
            const body = page.locator('pre:visible').filter({hasText:expected.split('\n')[0]}).first();
            await body.waitFor();
            assert.equal((await body.textContent()).trim(), expected);
        } else {
            const headings = [...expected.matchAll(/^## (.+)$/gm)].map(match => match[1]);
            assert.ok(headings.length);
            for (const name of headings) {
                await page.getByRole('heading', {name, exact:true}).first().waitFor();
            }
            assert.equal(await page.getByRole('heading', {name:'Try it', exact:true}).count(), 0);
        }
        console.log(origin, 'translated explanation checked', language);
    }
    for (const [language, path, tab, text] of [
        ['it', '00-html_svg/01-html_basics/01-hello_world', 'Descrizione', /eredita dalla pagina base/],
        ['de', '03-controllers/02-actions/02-actions_ask_references', 'Beschreibung', /Gib unter .*Empfänger.* einen Namen ein/],
    ]) {
        await page.goto(new URL('/gallery/' + path + '?wrapper=data,gallery&lang=' + language, origin).href);
        await page.getByRole('tab', {name:tab, exact:true}).click();
        await page.getByText(text).first().waitFor();
        console.log('Translated lesson visible', language, path);
    }
    await page.goto(new URL('/?lang=ar', origin).href);
    await page.frameLocator('iframe[src="/gallery/?lang=ar"]').locator('html[lang=ar][dir=rtl]').waitFor();
    console.log('Arabic index inherits RTL');
}

const browser = await chromium.launch({executablePath:process.env.CHROME});
try {
    for (const origin of process.argv.slice(2)) {
        const page = await browser.newPage({locale:'en-US', viewport:{width:1407, height:820}});
        page.setDefaultTimeout(12000);
        try {
            await verifyResources(page, origin);
            await verifySearch(page, origin);
            if (process.env.SEARCH_ONLY === '1') continue;
            await page.goto(new URL('/', origin).href);
            const bar = page.locator('#multiframe-menubar');
            const gear = bar.locator('#multiframe-settings-button');
            await gear.waitFor();
            for (const position of ['beside', 'below', 'auto', 'tooltip']) {
                await page.evaluate(value => gramlot.data.setItem('multiframe.style.labelPosition', value), position);
                await gear.locator('button[aria-label="Settings"]').waitFor();
                assert.equal(await gear.locator('.menu-caption').textContent(), '', position);
                assert.ok(await gear.locator('.icon').isVisible(), position);
            }
            await gear.click();
            await page.locator('#multiframe-settings').waitFor();
            await gear.click();
            await bar.locator('[aria-label="Language"]').first().click();
            await page.getByText('Italiano', {exact:true}).filter({visible:true}).first().click();
            await page.waitForURL(/lang=it/);
            await bar.locator('#gallery-search input[placeholder="Cerca in tutte le gallerie"]').waitFor();
            assert.equal(await page.locator('html').getAttribute('lang'), 'it');
            await page.goto(new URL('/', origin).href);
            await bar.locator('#gallery-search input[placeholder="Cerca in tutte le gallerie"]').waitFor();
            const index = page.frameLocator('iframe[src="/gallery/?lang=it"]');
            await index.getByText('Panoramica', {exact:true}).first().waitFor();
            await index.locator('#index-navigation-search[placeholder="Ricerca"]').waitFor();
            await index.getByText('Associazione dei dati', {exact:true}).first().waitFor();
            await page.goto(new URL('/gallery/?lang=ar', origin).href);
            await page.locator('html[lang=ar][dir=rtl]').waitFor();
            await page.locator('#index-navigation-search[placeholder="البحث"]').waitFor();
            await page.getByText('نظرة عامة', {exact:true}).first().waitFor();
            await page.locator('main h1').getByText('القاعدة', {exact:true}).first().waitFor();
            await page.locator('main').getByText('ربط البيانات', {exact:true}).first().waitFor();
            await page.getByText(/أنشئ واجهات واربطها بالبيانات/).first().waitFor();
            await page.goto(new URL('/gallery/03-controllers/02-actions/02-actions_ask_references?wrapper=data,gallery&lang=de', origin).href);
            await page.getByText('Bestätigungen und Empfänger', {exact:true}).first().waitFor();
            await page.getByText(/^Führen Sie eine Aktion direkt/).first().waitFor();
            await page.getByText('Noch keine Aktion', {exact:true}).first().waitFor();
            await page.getByText('Das Element übergeben, ohne eine ID nachzuschlagen', {exact:true}).first().waitFor();
            await page.getByText('Originaltext', {exact:true}).first().waitFor();
            await page.getByText('Beschreibung', {exact:true}).first().click();
            await page.getByText(/Gib unter .*Empfänger.* einen Namen ein/).first().waitFor();
            console.log(origin, 'language selection and icon-only settings passed');
        } finally {
            await page.close();
        }
    }
} finally {
    await browser.close();
}
