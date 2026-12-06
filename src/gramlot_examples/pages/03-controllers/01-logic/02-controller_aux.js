/**
 * The browser file of the lesson 02-controller. It adds its methods to the proxy `logic`:
 * the name `countPath` in the page names the method `gramlot.logic.countPath`.
 */
gramlot.addProxy('logic', {
    countPath(node, {counter}) { node.SET(counter, node.GET(counter) + 1); },
    setName(node) { node.SET('.filter.name', 'Grace'); },
    replaceFilter(node) { node.SET('.filter', node.GET('.replacement').deepcopy()); },
    changeCity(node) { node.SET('.filter.address.city', 'Milan'); },
});
