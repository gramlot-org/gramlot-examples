// Exercise the switching path from the tutorial, including the retained catalogue and mobile rail.
import assert from 'node:assert/strict';
import {chromium} from 'playwright';

const browser = await chromium.launch({executablePath:process.env.CHROME});
const commands = {tutorial_gallery:'Tutorial', gallery:'Base', chart_gallery:'Chart', advanced_gallery:'Advanced'};
const origins = process.argv.slice(2);
assert.ok(origins.length, 'Pass at least one gallery origin.');
try {
    for (const origin of origins) {
        for (const viewport of [{width:1280,height:800}, {width:390,height:844}]) {
            const page = await browser.newPage({viewport});
            try {
                await page.goto(new URL('/', origin).href);
                await page.locator('#catalogue-tutorial_gallery[src="/tutorial_gallery/catalogue"]').waitFor();
                const galleryButtons = page.locator('#workspace-rail > [id]').filter({
                    has: page.getByRole('button', {name:/^(Tutorial|Base|Chart|Advanced|Asqueel)$/}),
                });
                assert.deepEqual(await galleryButtons.evaluateAll(items => items.map(item => item.id)),
                    Object.keys(commands).map(key => 'workspace-' + key));
                const base = page.frameLocator('#catalogue-gallery');
                const search = base.getByRole('searchbox');
                for (const [key, title] of Object.entries(commands)) {
                    const line = page.locator('#workspace-' + key);
                    const caption = line.locator('button .menu-caption');
                    const button = line.locator('button');
                    await button.waitFor();
                    assert.equal(await button.getAttribute('aria-label'), title);
                    if (viewport.width > 600) {
                        await caption.waitFor({state:'hidden'});
                        const x = async id => {
                            const box = await page.locator('#workspace-' + id + ' button').locator('img,svg').first().boundingBox();
                            return box.x + box.width / 2;
                        };
                        assert.ok(Math.abs(await x(key) - await x('navigation')) < 1);
                    } else {
                        await caption.waitFor({state:'visible'});
                        assert.equal(await caption.innerText(), title);
                    }
                    await line.locator('button').click();
                    const catalogue = page.frameLocator('#catalogue-' + key);
                    const tree = catalogue.locator('#gallery-navigation-tree');
                    await tree.locator('[role=treeitem]').first().waitFor({state:'attached'});
                    if (key === 'advanced_gallery' || key === 'tutorial_gallery') {
                        await catalogue.frameLocator('iframe[src*="pages/00-index"]').first()
                            .getByRole('heading', {name:key === 'tutorial_gallery' ? 'Build a customer directory' : title + ' gallery', exact:true}).waitFor();
                    }
                    if (viewport.width > 600) {
                        await tree.locator('[data-path="features"] > .row').click();
                        const features = catalogue.locator('#gallery-features');
                        await features.getByRole('heading', {name:title + ' features', exact:true}).waitFor();
                        const links = features.locator('#feature-details .feature-links:visible').getByRole('button');
                        assert.equal(await links.count(), key === 'tutorial_gallery' ? 4 : 3);
                        await links.first().click();
                        await catalogue.getByRole('tab', {name:'Example', exact:true}).first().waitFor();
                    }
                    if (key === 'gallery') {
                        if (!await search.isVisible()) await page.locator('#workspace-navigation button').click();
                        await search.fill('Hello');
                    }
                }
                await page.locator('#workspace-gallery button').click();
                assert.equal(await base.locator('input[type=search]').inputValue(), 'Hello');
                console.log(origin, viewport.width, 'gallery labels, switching and retained search passed');
            } finally {
                await page.close();
            }
        }
    }
} finally {
    await browser.close();
}
