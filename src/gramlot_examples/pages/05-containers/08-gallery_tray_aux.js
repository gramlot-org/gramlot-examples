/**
 * The browser file of the lesson 08-gallery_tray. It adds its methods to the proxy `logic`:
 * the name `addExample` in the page names the method `gramlot.logic.addExample`.
 */

import {Bag} from '@gramlot/gramlot';

gramlot.addProxy('logic', {
    addExample(node) {
        const example = node.GET('.examples.' + node.GET('.choice'));
        const index = node.GET('.sequence') || 0;
        const key = `card_${index + 1}`;
        const row = Math.floor(index / 2);
        node.SET(`.layout.${key}`, new Bag({left:20 + (index % 2) * 430, top:20 + row * 340,
            width:600, height:460, layer:0, rotation:0, scale:0.65, selected:false}));
        const tray = node.builder.nodeById('galleryTray');
        tray.setAttr({min_height:`${Math.max(700, (row + 1) * 340 + 180)}px`});
        const card = tray.div({node_label:key, lbl:example.getItem('title'), closable:true, height:'100%',
            minWidth:300, minHeight:220, box_c_padding:0});
        card.iframe({src:example.getItem('url'), src_wrapper:'data', title:example.getItem('title'),
            width:'100%', height:'100%', border:0, display:'block'});
        node.SET('.sequence', index + 1);
    },
});
