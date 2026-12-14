/**
 * The browser file of the lesson 04-freeze. It adds its methods to the proxy `logic`:
 * the name `sourceNode` in the page names the method `gramlot.logic.sourceNode`.
 */
gramlot.addProxy('logic', {
    sourceNode(nodeId) {
        return this.page.src.builder.nodeById(nodeId);
    },

    freeze(node) {
        this.page.src.renderer.freeze(this.sourceNode('board'));
        node.SET('.frozen', true);
    },

    add(node) {
        node.SET('.count', node.GET('.count') + 1);
    },

    removeLast() {
        const items = this.sourceNode('items').value;
        const last = items.getNodes().at(-1);
        if (last) items.popNode(last.label);
    },

    thaw(node) {
        this.page.src.renderer.unfreeze(this.sourceNode('board'));
        node.SET('.frozen', false);
    },
});
