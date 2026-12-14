/**
 * The browser file of the lesson 04-publish_subscribe. It adds its methods to the proxy `logic`:
 * the name `save` in the page names the method `gramlot.logic.save`.
 */
gramlot.addProxy('logic', {
    save(node, {text, _reason}) { node.SET('.summary', `${text} (${_reason})`); },
    publishMessage(node, {text}) { this.page.publish('saved', {text}); },
    sendToNode(node, {target, text}) { target.publish('refresh', {text}); },
    receive(node, {text}) { node.SET('.received', text); },
});
