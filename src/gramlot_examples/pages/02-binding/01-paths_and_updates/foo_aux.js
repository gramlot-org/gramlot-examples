/**
 * The browser file of the lesson foo. It adds its methods to the proxy `logic`:
 * the name `playSample` in the page names the method `gramlot.logic.playSample`.
 */
gramlot.addProxy('logic', {
    playSample(node) {
        const sample = node.GET('customer').deepcopy();
        const draft = sample.deepcopy();
        draft.setItem('city', '');
        node.SET('.', draft);
        node.SET('ui.playSample', sample);
    },

    clearSample(node) {
        node.SET('ui.playSample', null);
        node.SET('.', null);
    },
});
