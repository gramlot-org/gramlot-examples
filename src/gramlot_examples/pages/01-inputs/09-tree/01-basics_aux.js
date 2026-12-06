/**
 * The browser file of the lesson 01-basics. It adds its methods to the proxy `logic`:
 * the name `plainCaption` in the page names the method `gramlot.logic.plainCaption`.
 */

import {Bag} from '@gramlot/gramlot';

gramlot.addProxy('logic', {
    plainCaption(source, {item}) { return {text: `${item.label} — ${item.staticValue instanceof Bag ? 'group' : 'entry'}`}; },
    richCaption(source, {item, opened}) {
        const caption = item.attr.caption ?? item.label;
        return item.attr.rich ? {html: `<strong>${caption}</strong> <em>(${opened ? 'open' : 'ready'})</em>`} : {text: caption};
    },
    rowIcon(source, {item, opened}) {
        if (item.label === 'starred') return 'favorite-icon';
        if (item.staticValue instanceof Bag) return opened ? 'opened-icon' : 'branch-icon';
        return 'leaf-icon';
    },
    rowClass(source, {opened}) { return opened ? 'expanded-caption' : 'regular-caption'; },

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

    presentRowAction(source, {item, action}) {
        const mode = item.attr.actionMode;
        const checklist = action === 'inspect' && mode === 'checklist';
        return {
            hidden: action === 'inspect' && mode === 'menu',
            icon: checklist ? 'confirm' : 'info',
            title: checklist ? 'Inspect checklist' : 'Inspect row'
        };
    },

    inspectRow(source, {item, path}) {
        source.SET('.acted', path);
        source.SET('.message', `Inspected ${item.attr.caption}`);
    },

    recordRow(source, {path}) {
        source.SET('.acted', path);
        source.SET('.message', 'Recorded the row path');
    },
});
