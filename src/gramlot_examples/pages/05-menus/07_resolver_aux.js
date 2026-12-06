/**
 * The browser file of the lesson 07_resolver. It adds its methods to the proxy `logic`:
 * the name `save` in the page names the method `gramlot.logic.save`.
 */
gramlot.addProxy('logic', {
    save(node, message) {
        node.SET('document.result', `Received ${message.command} for document ${message.parameters.id}; sender ${message.sender.label}; target ${message.target.label}`);
    },
    undo(node) {
        node.SET('document.title', 'Working document');
        node.SET('document.result', 'Undo received by the central content');
    },
    toggleDetails(node) {
        node.SET('document.details', !node.GET('document.details'));
    },
    exportDocument(node, message) {
        node.SET('document.result', `Export ${message.parameters.format} for document ${message.parameters.id}`);
    },
});
