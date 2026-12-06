/**
 * The browser file of the lesson 08_workspace. It adds its methods to the proxy `logic`:
 * the name `save` in the page names the method `gramlot.logic.save`.
 */
gramlot.addProxy('logic', {
    save(node,message){node.SET('document.result',`Save document ${message.parameters.id}; sender ${message.sender.label}; shift=${message.modifiers.shift}`);},
    undo(node){node.SET('document.title','Working document');node.SET('document.result','Undo received by the central content');},
    toggleDetails(node){const visible=!node.GET('document.details');node.SET('document.details',visible);node.SET('document.result',`Details ${visible ? 'shown' : 'hidden'}`);},
    exportDocument(node,message){node.SET('document.result',`Export ${message.parameters.format} for document ${message.parameters.id}`);},
});
