/**
 * The browser file of the lesson 03-plain_and_delayed_buttons. It adds its methods to the proxy `logic`:
 * the name `countBurst` in the page names the method `gramlot.logic.countBurst`.
 */
gramlot.addProxy('logic', {
    countBurst(node, {button_counter}) {
        node.SET('.count', button_counter);
        node.SET('.runs', node.GET('.runs') + 1);
    },
});
