/**
 * The browser file of the lesson 06_frame_grid. It adds its methods to the proxy `logic`:
 * the name `updateFirst` in the page names the method `gramlot.logic.updateFirst`.
 */
gramlot.addProxy('logic', {
    updateFirst(node) {
        const first=node.GET('.rows').getNodes()[0];
        if (!first) return;
        const {quantity}=first.getAttr();
        first.setAttr({price:99.5,total:quantity*99.5,netTotal:quantity*99.5});
        node.SET('.status','First row updated');
    },
    removeLast(node) {
        const rows=node.GET('.rows'), last=rows.getNodes().at(-1);
        if (!last) return;
        rows.popNode(last.label);node.SET('.status','Last row removed');
    },
});
