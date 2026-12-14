/**
 * The browser file of the lesson 01-end_to_end. It adds its methods to the proxy `logic`:
 * the name `sourceNode` in the page names the method `gramlot.logic.sourceNode`.
 */
gramlot.addProxy('logic', {
    sourceNode(nodeId) {
        return this.page.src.builder.nodeById(nodeId);
    },

    /** Controller of the total: the circle turns red above 10. */
    paint(node, kwargs) {
        node.SET('.color', kwargs.total > 10 ? '#b13d48' : '#23745b');
    },

    /** The button's nested controller: one call per click, with its counter and modifiers. */
    press(node, kwargs) {
        node.SET('.presses', `Pressed ${kwargs.button_counter} times`);
        node.SET('.modifiers', kwargs.button_shift ? 'with Shift' : 'without modifiers');
    },

    freeze() {
        this.page.src.renderer.freeze(this.sourceNode('later'));
    },

    removeNote() {
        const notes = this.sourceNode('notes').value;
        const last = notes.getNodes().at(-1);
        if (last) notes.popNode(last.label);
    },

    thaw() {
        this.page.src.renderer.unfreeze(this.sourceNode('later'));
    },
});
