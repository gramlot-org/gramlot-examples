/**
 * The browser file of the lesson 02-actions_ask_references. It adds its methods to the proxy `logic`:
 * the name `greet` in the page names the method `gramlot.logic.greet`.
 */
gramlot.addProxy('logic', {
    greet(node, {name}) { node.SET('.result', `Hello ${name}`); },
    changeSource(node, {target}) { target.setValue('Changed through Source'); },
    describeDom(node, {target}) { node.SET('.reference', `DOM element: ${gramlot.dom.getDomNode(target).tagName}`); },
});
