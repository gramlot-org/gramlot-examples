import assert from 'node:assert/strict';
const seriesLessons = ['chart-synchronized', 'chart-confidence-bands', 'chart-independent', 'chart-missing-data'];

async function verifySeries(page, key) {
    const plots = page.locator('gramlot-chart-view .uplot');
    const canvas = plots.last().locator('canvas');
    await canvas.waitFor();
    const choose = async index => {
        await page.locator('gramlot-filtering-select .toggle').click();
        await page.getByRole('option').nth(index).click();
    };
    if (key === 'chart-synchronized') {
        const overlay = plots.first().locator('.u-over');
        const {width, height} = await overlay.boundingBox();
        const readings = plots.locator('.u-value');
        await overlay.hover({position: {x: width / 2, y: height / 2}});
        await readings.filter({hasText: /^89$/}).waitFor();
        assert.deepEqual(await readings.allTextContents(), ['6', '16', '6', '89']);
        const peer = await canvas.elementHandle();
        await choose(1);
        await peer.waitForElementState('hidden');
        await canvas.waitFor();
        await overlay.hover({position: {x: width / 4, y: height / 2}});
        await readings.filter({hasText: /^8$/}).waitFor();
        assert.deepEqual(await readings.allTextContents(), ['3', '8', '--', '--']);
        await choose(0);
        return;
    }

    // Each edit changes the plot, and restoring the option recovers the original drawing.
    const drawing = () => canvas.evaluate(node => node.toDataURL());
    const initial = await drawing();
    for (const index of [1, 0]) {
        const previous = await canvas.elementHandle();
        if (key === 'chart-missing-data') {
            await page.locator('label').filter({hasText: /^Bridge missing readings$/}).click();
        } else {
            await choose(index);
        }
        await previous.waitForElementState('hidden');
        await canvas.waitFor();
        assert.equal((await drawing()) === initial, index === 0, key);
    }
}

// Reports mount their chart panes open, without a grid's Chart button.
const reportViews = new Map([
    ['chart-reports-01', 2], ['chart-reports-02', 1], ['chart-reports-03', 1],
    ['chart-reports-05', 2], ['chart-reports-06', 2], ['chart-reports-07', 1],
]);

export async function verifyChart(page, key) {
    if (reportViews.has(key)) {
        const views = page.locator('gramlot-chart-view');
        const settings = page.getByRole('button', {name: 'Chart settings', exact: true});
        const expected = reportViews.get(key);
        for (let i = 0; i < expected; i++) {
            await settings.nth(i).waitFor({timeout: 15000});
            await views.nth(i).locator('svg, canvas').first().waitFor({timeout: 30000});
        }
        assert.equal(await views.count(), expected, key);
        assert.equal(await settings.count(), expected, key);
        assert.equal(await page.getByRole('button', {name: 'Dismiss notification'}).count(), 0, key);
        if (expected === 2) {
            const count = key === 'chart-reports-01' ? 8 : 2;
            assert.equal(await page.locator('#loaded-period').innerText(), '2025 vs 2024', key);
            assert.equal(await page.locator('#loaded-count').innerText(), 'Territories: ' + count, key);
            const rows = await page.locator('html').evaluate(el =>
                el.ownerDocument.defaultView.gramlot.data.getItem('report.rows').getNodes().length);
            assert.equal(rows, count, key);
            assert.equal(await page.locator('#report-error').innerText(), '', key);
        }
        return;
    }
    if (seriesLessons.includes(key)) return verifySeries(page, key);
   if(key !== 'grid-charts')await page.getByRole('button',{name:'Chart',exact:true}).first().click();
   await page.getByRole('button',{name:'Chart settings',exact:true}).waitFor({timeout:15000});
   await page.locator('gramlot-chart-view svg, gramlot-chart-view canvas').first().waitFor({timeout:30000});
   
   
   if(key === 'chart-bars'){
    const view=page.locator('gramlot-chart-view svg').first();
    const before=await view.innerHTML();
    await page.getByRole('textbox',{name:'North revenue',exact:true}).press('ControlOrMeta+A');
    await page.getByRole('textbox',{name:'North revenue',exact:true}).pressSequentially('240');
    await page.getByRole('textbox',{name:'North revenue',exact:true}).press('Tab');
    await page.waitForFunction(()=>window.gramlot.data.getItem('report.rows.north.revenue')===240);
    await page.waitForFunction(previous=>document.querySelector('gramlot-chart-view').shadowRoot.querySelector('svg').innerHTML!==previous,before);
    await page.evaluate(()=>window.gramlot.data.setItem('report._chart.chartType','line'));
    await page.evaluate(()=>window.gramlot.data.setItem('report._chart.open',false));
    await page.getByRole('button',{name:'Chart',exact:true}).first().click();
    await page.getByRole('button',{name:'Chart settings',exact:true}).waitFor();
    const config=await page.evaluate(()=>window.gramlot.data.getItem('report._chart.chartType'));
    assert.equal(config,'line');
    await page.locator('gramlot-search-box input').fill('North');
    await page.waitForFunction(()=>!document.querySelector('gramlot-chart-view').shadowRoot.querySelector('svg').textContent.includes('South'));
    assert.equal(await page.evaluate(()=>window.gramlot.data.getItem('report.rows').getNodes().length),4);
    await page.locator('gramlot-search-box input').fill('');
    await page.waitForFunction(()=>document.querySelector('gramlot-chart-view').shadowRoot.querySelector('svg').textContent.includes('South'));
   }
}
export const chartBehaviors = Object.fromEntries([
    ...seriesLessons,
 'chart-bars','chart-trends','chart-shares','chart-points','grid-charts',
 'chart-bars-3d','chart-surface','chart-territories'
].map(key => [key, page => verifyChart(page, key)]));

chartBehaviors['chart-reports-04'] = async page => {
    await page.locator('#stream-rate .toggle').click();
    await page.getByRole('option', {name: '10', exact: true}).click();
    await page.waitForFunction(() => gramlot.data.getItem('stream.rate') === '10');
};
chartBehaviors['system-monitor-02'] = async page => {
    await page.getByRole('combobox', {name: 'FFT size'}).press('ArrowDown');
    await page.getByRole('option', {name: '2048', exact: true}).click();
    await page.waitForFunction(() => gramlot.data.getItem('audio.fftSize.value') === 2048);
};
