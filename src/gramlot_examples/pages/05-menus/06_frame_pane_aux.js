/**
 * The browser file of the lesson 06_frame_pane. It adds its methods to the proxy `logic`:
 * the name `receive` in the page names the method `gramlot.logic.receive`.
 */
gramlot.addProxy('logic', {
    receive(node, message) {
        const text = `${message.command} | sender: ${message.sender.label} | target: ${message.target.label} | id: ${message.parameters.id} | shift: ${message.modifiers.shift}`;
        node.SET(message.target.label === 'inner_editor' ? 'innerResult' : 'outerResult', text);
    },
});
