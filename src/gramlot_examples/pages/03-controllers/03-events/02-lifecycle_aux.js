/**
 * The browser file of the lesson 02-lifecycle. It adds its methods to the proxy `logic`:
 * the name `branch` in the page names the method `gramlot.logic.branch`.
 */
gramlot.addProxy('logic', {
    /** The branch by its nodeId, or null once it has been removed: nodeById throws for an unknown id. */
    branch() {
        try { return this.page.src.builder.nodeById('observed'); }
        catch (error) {
            if (error.message === 'nodeId not found: observed') return null;
            throw error;
        }
    },
    record(node, {stage}) {
        const previous = node.GET('.trace');
        node.SET('.trace', previous ? `${previous} → ${stage}` : stage);
    },
    tick(node) { node.SET('.ticks', node.GET('.ticks') + 1); },
    freeze() { const branch = this.branch(); if (branch) this.page.src.renderer.freeze(branch); },
    thaw() { const branch = this.branch(); if (branch) this.page.src.renderer.unfreeze(branch); },
    inspect(node) {
        const branch = this.branch();
        if (!branch) { node.SET('.lookup', 'Source branch absent'); return; }
        const element = this.page.dom.getDomNode(branch);
        // nodeById answers the stable handle of the node; wrapSource gives the same handle for the same node.
        const back = element && this.page.src.builder.wrapSource(this.page.dom.getBaseSourceNode(element));
        node.SET('.lookup', back === branch ? 'Source → DOM → same Source' : 'Source present; DOM absent');
    },
    remove() {
        const branch = this.branch();
        if (branch) branch.parentBag.popNode(branch.label);
    },
});
