/**
 * The browser file of the lesson 03-callbacks_and_icons. It adds its methods to the proxy `logic`:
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
});
