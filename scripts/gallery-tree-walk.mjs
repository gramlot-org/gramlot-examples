// Walk the displayed tree in order, including lazy branches and unexpected leaves.
async function inspectLevel(rows, tree, visit) {
    await rows.first().waitFor();
    const paths = await rows.evaluateAll(items => items.map(item => item.dataset.path));
    for (const path of paths) {
        if (path === 'features') continue; // Built-in feature index.
        const row = tree.locator('[role=treeitem][data-path="' + path + '"]');
        const expanded = await row.getAttribute('aria-expanded');
        if (expanded === null) {
            await visit(path.split('.').at(-1), row);
        } else {
            if (expanded === 'false') await row.locator(':scope > .row > .expander').click();
            await inspectLevel(row.locator(':scope > [role=group] > [role=treeitem]'), tree, visit);
        }
    }
}

export function visitLessons(tree, visit) {
    return inspectLevel(tree.locator('[role=tree] > ul > [role=treeitem]'), tree, visit);
}
