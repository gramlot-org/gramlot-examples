import assert from 'node:assert/strict';

export const widgetLessonsBehaviors = {
    async 'qr-barcodes'(page) {
        const qr = page.getByRole('img', {name: 'QR code'});
        const barcode = page.locator('gramlot-bar-code');
        const message = page.getByRole('textbox', {name: 'Text or URL'});
        const value = page.getByRole('textbox', {name: 'Value'});
        const format = page.getByRole('combobox', {name: 'Format'});
        const show = page.getByRole('button', {name: 'Show options'});
        const image = () => qr.evaluate(canvas => canvas.toDataURL());
        const initial = await image();
        assert.equal(await value.inputValue(), '00123ABC');
        await message.fill('Visit Gramlot');
        await page.waitForFunction(before => {
            const canvas = document.querySelector('gramlot-qr-code').shadowRoot.querySelector('canvas');
            return canvas && canvas.toDataURL() !== before;
        }, initial);
        assert.equal(await value.inputValue(), '00123ABC');

        await show.click();
        const formats = await page.getByRole('option').allTextContents();
        assert.equal(new Set(formats).size, 22);
        for (const name of formats) {
            await page.getByRole('option', {name, exact: true}).click();
            await barcode.getByRole('img', {name: name + ' barcode', exact: true}).waitFor();
            if (name !== formats.at(-1)) await show.click();
        }

        const group = page.getByRole('group', {name: 'Barcode'});
        await group.click({button: 'right'});
        assert.equal(await page.getByRole('menuitemcheckbox').count(), formats.length);
        for (const name of formats) {
            assert.equal(await page.getByRole('menuitemcheckbox', {
                name, exact: true, checked: name === formats.at(-1),
            }).count(), 1, name);
        }
        await page.getByRole('menuitemcheckbox', {name: 'EAN2'}).getByRole('button').click();
        await barcode.getByRole('img', {name: 'EAN2 barcode'}).waitFor();
        assert.equal(await format.inputValue(), 'EAN2');
        assert.equal(await value.inputValue(), '05');
        await value.fill('5');
        await barcode.getByText('Cannot encode this value.').waitFor();
        assert.equal(await barcode.locator('canvas').count(), 0);
        await page.getByRole('button', {name: 'Restore sample'}).click();
        await barcode.getByRole('img', {name: 'EAN2 barcode'}).waitFor();
        assert.equal(await value.inputValue(), '05');
        assert.equal(await message.inputValue(), 'Visit Gramlot');
        await message.fill('');
        await qr.waitFor({state: 'detached'});
        assert.ok(await barcode.locator('canvas').isVisible());
    },

    async 'multi-value-editor'(page, text) {
        const count = () => page.evaluate(() => gramlot.data.getItem('counter.score.count'));
        assert.equal(await count(), 12);
        assert.equal(await text('#score-count'), '12');
        assert.equal((await text('#add-item')).trim(), 'Add a book');
        await page.locator('#add-item').click();
        await page.waitForFunction(() => gramlot.data.getItem('counter.score.count') === 13);
        assert.equal(await text('#score-count'), '13');
        await page.getByRole('button', {name: 'Increase Count', exact: true}).click();
        await page.waitForFunction(() => gramlot.data.getItem('counter.score.count') === 14);
        assert.equal(await text('#score-count'), '14');
    },

    async 'gramlot-catalog'(page) {
        const data = path => page.evaluate(path => gramlot.data.getItem(path), path);
        assert.equal(await data('explorer.open'), null);
        await page.getByRole('button', {name: 'Open catalog', exact: true}).click();
        await page.waitForFunction(() => gramlot.data.getItem('explorer.open') === true);
        await page.locator('gramlot-catalog').waitFor();
        assert.equal(await data('explorer.catalog.components.selectedPath'), 'buttons.button');
        await page.getByText('root.button("Button")', {exact: true}).waitFor();
    },

    async 'transform-pane'(page) {
        const stage = page.locator('#transform-stage');
        await stage.scrollIntoViewIfNeeded();
        const bounds = await stage.boundingBox();
        assert.ok(bounds, 'Transform stage is visible');
        const x = Math.round(bounds.x + bounds.width / 2);
        const y = Math.round(bounds.y + bounds.height / 2);
        await page.mouse.move(x, y);
        await page.mouse.down();
        await page.mouse.move(x + 40, y + 30, {steps: 5});
        await page.mouse.up();

        const readPose = () => page.evaluate(() =>
            ['x', 'y', 'rotate', 'zoom'].map(name => gramlot.data.getItem('transformDemo.pose.' + name))
        );
        const report = page.locator('#transform-last-gesture');
        assert.deepEqual(await readPose(), [40, 30, 0, 1]);
        assert.match(await report.textContent(), /^Last gesture:/);
        const lastGesture = await report.textContent();

        for (const [label, value] of [['Angle (°)', '30'], ['Zoom', '2']]) {
            const field = page.getByRole('textbox', {name: label, exact: true});
            await field.press('ControlOrMeta+a');
            await field.pressSequentially(value);
            await field.press('Tab');
        }
        assert.deepEqual(await readPose(), [40, 30, 30, 2]);
        assert.equal(await page.locator('#transform-card').evaluate(card => card.style.transform),
            'translate(40px, 30px) rotate(30deg) scale(2)');
        assert.equal(await report.textContent(), lastGesture);

        const note = page.getByRole('textbox', {name: 'Card note', exact: true});
        await note.fill('Keep this note');
        await page.getByRole('button', {name: 'Reset pose', exact: true}).click();
        assert.deepEqual(await readPose(), [0, 0, 0, 1]);
        assert.equal(await note.inputValue(), 'Keep this note');
        assert.equal(await report.textContent(), lastGesture);
    },

    async 'tree-row-actions'(page, text) {
        const tree = page.locator('#row-actions-tree');
        const caption = name => tree.getByText(name, {exact: true});
        const inspect = page.locator('#inspect-row');
        await caption('Notes').click();
        await caption('Checklist').hover();
        await inspect.getByRole('button', {name: 'Inspect checklist'}).click();
        assert.equal(await text('#acted-row-path'), 'checklist');
        assert.equal(await text('#selected-row-path'), 'notes');

        // Some browsers keep focus on the clicked button, which retains its row context.
        await tree.locator('[role="treeitem"][data-path="archive"]').focus();
        await caption('Archive').hover();
        await inspect.waitFor({state: 'hidden'});
        await page.locator('#row-more').getByRole('button', {name: 'Open menu'}).click();
        await page.getByText('Record row path', {exact: true}).click();
        assert.equal(await text('#acted-row-path'), 'archive');
        assert.equal(await text('#selected-row-path'), 'notes');
    },
};

widgetLessonsBehaviors['rotary-knob'] = async page => {
    await page.locator('gramlot-knob input').press('ArrowUp');
    await page.waitForFunction(() => gramlot.data.getItem('level.amount') === 2.75);
};
widgetLessonsBehaviors['star-rating'] = async page => {
    await page.locator('gramlot-star-rating input').press('ArrowRight');
    assert.equal(await page.getByRole('status').innerText(), 'Rating: 4');
};
