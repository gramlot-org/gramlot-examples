/**
 * The browser file of the lesson 03-data_remote. It adds its methods to the proxy `logic`:
 * the name `readMenu` in the page names the method `gramlot.logic.readMenu`.
 */
gramlot.addProxy('logic', {
    readMenu(node) {
        node.SET('.read_value', node.GET('.menu'));
    },
});
