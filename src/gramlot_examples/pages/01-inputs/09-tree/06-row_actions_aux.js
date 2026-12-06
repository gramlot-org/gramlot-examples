/**
 * The browser file of the lesson 06-row_actions. It adds its methods to the proxy `logic`:
 * the name `presentRowAction` in the page names the method `gramlot.logic.presentRowAction`.
 */
gramlot.addProxy('logic', {
    presentRowAction(source, {item, action}) {
        const mode = item.attr.actionMode;
        const checklist = action === 'inspect' && mode === 'checklist';
        return {
            hidden: action === 'inspect' && mode === 'menu',
            icon: checklist ? 'confirm' : 'info',
            title: checklist ? 'Inspect checklist' : 'Inspect row'
        };
    },

    inspectRow(source, {item, path}) {
        source.SET('.acted', path);
        source.SET('.message', `Inspected ${item.attr.caption}`);
    },

    recordRow(source, {path}) {
        source.SET('.acted', path);
        source.SET('.message', 'Recorded the row path');
    },
});
