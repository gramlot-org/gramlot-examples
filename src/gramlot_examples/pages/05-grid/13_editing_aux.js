/**
 * The browser file of the lesson 13_editing. It adds its methods to the proxy `logic`:
 * the name `validateAndAccept` in the page names the method `gramlot.logic.validateAndAccept`.
 */
gramlot.addProxy('logic', {
    async validateAndAccept(node) {
        const session = node.formState;
        node.SET('ui.notice','Checking every declared cell, including rows outside the viewport…');
        try {
            const valid = await session.validate();
            node.SET('ui.notice', valid && session.accept()
                ? 'Accepted locally. Restore now returns to this snapshot.'
                : 'Not accepted. Check Errors and unfinished drafts. If data changed during validation, run the check again.');
        } catch (error) { node.SET('ui.notice',`Validation could not finish: ${error.message}`); }
    },
});
