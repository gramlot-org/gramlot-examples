/**
 * The browser file of the lesson 05-frame_messages. It adds its methods to the proxy `logic`:
 * the name `setup` in the page names the method `gramlot.logic.setup`.
 */
gramlot.addProxy('logic', {
    setup(node) {
        const url = new URL(this.page.dom.getDomNode(node.parentNode).ownerDocument.location.href);
        const child = url.hash === '#child';
        node.SET('.child', child);
        if (!child) {
            node.SET('.childReady', false);
            url.hash = 'child';
            node.SET('.frame_url', url.href);
        }
    },
    sendChild(node, {target, text}) {
        try { this.page.publish({topic: 'message', iframe: target}, {text}); }
        catch (error) { node.SET('.received', error.message); }
    },
    reply(node, {text, child}) {
        if (child) this.page.publish({topic: 'message', parent: true}, {text});
        else node.SET('.received', 'Use Reply inside the child page.');
    },
    receive(node, {text}) { node.SET('.received', text); },
});
