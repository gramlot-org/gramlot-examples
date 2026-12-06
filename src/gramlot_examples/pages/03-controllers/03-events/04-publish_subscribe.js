import {GalleryPage} from '@gramlot/gramlot-examples/gallery';

export class Page extends GalleryPage {
    main(root) {
        const main_content = root.main({class: 'example-page stack', datapath: 'messages'});
        main_content.textbox({lbl: 'Message', id: 'message', value: '^.text', live: true});
        main_content.button('Direct controller', {id: 'direct'}).dataController({func: 'save', text: '=.text'});
        main_content.button('Publish', {id: 'publish'}).dataController({func: 'publishMessage', text: '=.text'});
        main_content.dataController({func: 'save', subscribe_saved: true});
        main_content.p('^.summary', {id: 'summary'});
        main_content.button('Ask, then publish', {id: 'ask'}).dataController({func: 'publishMessage',
            _ask: {title: 'Message', fields: [{name: 'text', lbl: 'Message', required: true}]}, text: '=.text'});
        main_content.h2('Two independent receivers');
        for (const name of ['left', 'right']) {
            const box = main_content.section({class: 'card stack', datapath: `.${name}`});
            box.h3(name[0].toUpperCase() + name.slice(1));
            const target = box.dataController({func: 'receive', selfsubscribe_refresh: true});
            box.button(`Send to ${name}`, {id: `send-${name}`}).dataController({func: 'sendToNode', target, text: '=.text'});
            box.p('^.received', {id: `received-${name}`});
        }
    }
}
