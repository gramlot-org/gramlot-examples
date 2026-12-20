import assert from 'node:assert/strict';

// Read the first painted ancestor of each panel, including native shadow slots.
function background(node) {
    for (let el=node; el; el=el.assignedSlot || el.parentElement || el.getRootNode().host) {
        const color = getComputedStyle(el).backgroundColor;
        if (color !== 'rgba(0, 0, 0, 0)') return color;
    }
    return 'transparent';
}

export async function checkAppearance(page, scope, nav) {
    const branch = nav.locator('[role="treeitem"][data-path="appearance"]');
    const region = name => scope.getByRole('region',{name,exact:true});
    const names = ['Theme','Style','Widgets'];
    if (await branch.getAttribute('aria-expanded') !== 'true') {
        await branch.press('ArrowRight');
    }
    const leaves = branch.getByRole('treeitem');
    await leaves.first().waitFor();
    assert.deepEqual((await leaves.allTextContents()).map(s=>s.trim()), names);
    for (const name of ['Style','Widgets','Theme']) {
        const node = branch.getByRole('treeitem',{name,exact:true});
        await node.click();
        await region(name).waitFor();
        assert.equal(await node.getAttribute('aria-selected'),'true');
    }
    const pane = scope.locator('.gramlot-options-pane').filter({has:nav});
    assert.equal(await pane.getByRole('tab').count(),0);
    const separator = pane.getByRole('separator',{name:'Resize left region'});
    await separator.waitFor();
    assert.notEqual(await nav.evaluate(background), await region('Theme').evaluate(background),
        'Navigation and settings editor need distinct backgrounds');
    const before = await nav.boundingBox();
    const editor = await region('Theme').boundingBox();
    const box = await separator.boundingBox();
    const x = box.x + box.width/2, y = box.y + box.height/2;
    await page.mouse.move(x,y);
    await page.mouse.down();
    await page.mouse.move(x+32,y,{steps:8});
    await page.mouse.up();
    await nav.evaluate(el => new Promise(resolve => {
        requestAnimationFrame(() => requestAnimationFrame(() => resolve(el.clientWidth)));
    }));
    const after = await nav.boundingBox();
    assert.ok(after.width > before.width+10, 'Dragging the divider must widen the settings tree');
    assert.ok((await region('Theme').boundingBox()).width < editor.width-10, 'The editor must resize with the tree');
    return names;
}
