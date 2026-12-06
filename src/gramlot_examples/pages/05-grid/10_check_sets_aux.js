/**
 * The browser file of the lesson 10_check_sets. It adds its methods to the proxy `logic`:
 * the name `addSet` in the page names the method `gramlot.logic.addSet`.
 */

function addColumn(node, title) {
    const field = title.toLowerCase(), columns = node.GET('.structure.view_0.rows_0');
    columns.setItem(field, null, {tag:'cell', field, name:title[0], title,
        width:'40px', align:'center', check:'multiple', checked:'^.sets.' + field, checkedField:'id'});
    const nodes = columns.getNodes();
    if (nodes.indexOf(columns.getNode(field)) > nodes.indexOf(columns.getNode('name'))) {
        columns.move(nodes.indexOf(columns.getNode(field)), nodes.indexOf(columns.getNode('name')));
    }
}

gramlot.addProxy('logic', {
    addSet(node) { addColumn(node, node.getAttr('seller')); },
    filterSets(node) {
        const names = node.getAttr('names');
        if (names) for (const name of names.split(',')) addColumn(node, name);
        node.SET('.setFilter', names.toLowerCase());
    },
});
