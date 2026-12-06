/**
 * The browser file of the lesson 04-internal_drag. It adds its methods to the proxy `logic`:
 * the name `prepareDocument` in the page names the method `gramlot.logic.prepareDocument`.
 */
gramlot.addProxy('logic', {
    prepareDocument(source, {dragValues, item}) {
        dragValues['app/document'] = {code: item.label, caption: item.attr.caption, content: item.staticValue};
    },
    acceptDocument(source, {item}) {
        return item.attr.accepts === true;
    },
    copyDocument(source, {dropValues, item}) {
        const document = dropValues['app/document'];
        item.staticValue.setItem(document.code, document.content, {caption: document.caption});
        source.SET('.lastDrop', `Copied ${document.caption} to ${item.attr.caption}`);
    },
    dragFinished(source, {dropEffect}) {
        source.SET('.lastEnd', `Browser gesture: ${dropEffect}`);
    },
});
