import {GalleryPage} from '@gramlot/gramlot-examples/gallery';

export class Page extends GalleryPage {
    main(root) {
        const main_content = root.main({class: 'example-page stack', datapath: 'frames'});
        main_content.textbox({lbl: 'Message', id: 'message', value: '^.text', live: true});
        const parent = main_content.section({hidden: '^.child', class: 'stack'});
        const frame = parent.iframe({
            id: 'detail', title: 'Child page', class: 'frame-preview',
            src: '^.frame_url', src_wrapper: 'data',
            onStarted: "this.SET('.childReady', true)",
        });
        parent.button('Send to child', {id: 'send-child', disabled: '^.childReady:=!{}'}).dataController({
            func: 'sendChild', target: frame, text: '=.text',
        });
        main_content.button('Reply to parent', {id: 'reply', visible: '^.child'}).dataController({func: 'reply', text: '=.text', child: '=.child'});
        main_content.p('^.received', {id: 'received'});
        main_content.dataController({func: 'receive', subscribe_message: true});
        main_content.dataController({func: 'setup', _onStart: true});
    }
}
