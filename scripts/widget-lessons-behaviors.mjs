import assert from 'node:assert/strict';

export const widgetLessonsBehaviors = {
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
