/**
 * The browser file of the lesson 14_floating_editor. It adds its methods to the proxy `logic`:
 * the name `save` in the page names the method `gramlot.logic.save`.
 */
gramlot.addProxy('logic', {
    async save(node) {
        const form = node.formState;
        if (!await form.validate() || !form.accept()) return;
        node.SET('editor.saved', form.data.deepcopy());
        node.SET('editor.notice', 'Saved in page Data.');
        node.SET('editor.open', false);
    },
    undo(node, message) {
        node.formState.restore();
        node.SET('editor.notice', 'Draft restored to the saved document.');
        if (message.parameters.close) node.SET('editor.open', false);
    },
    toggleDetails(node) {
        node.SET('editor.details', !node.GET('editor.details'));
    },
    discardOnClose(node) {
        node.formState.restore();
        node.SET('editor.notice', 'Draft discarded.');
        return true;
    },
});
