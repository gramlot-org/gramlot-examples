/**
 * The browser file of the lesson 05_shared_store. It adds its methods to the proxy `logic`:
 * the name `toggleQuantity` in the page names the method `gramlot.logic.toggleQuantity`.
 */
gramlot.addProxy('logic', {
    toggleQuantity(node) {
        const row = node.GET('.rows').getNode('r3');
        row.setAttr({quantity:row.getAttr('quantity') === 0 ? 12 : 0});
    },
});
