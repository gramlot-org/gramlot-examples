import {GalleryPage} from '@gramlot/gramlot-examples/gallery';

export class Page extends GalleryPage {
    main(root) {
        const demo = root.main({class:'example-page stack', datapath:'notebook'});
        demo.dataSetter({destination_path:'.page', value:'notes'});
        demo.p('Write a note, switch pages and come back. All three controls follow the same Stack.');
        const frame = demo.framePane({height:'19rem'});
        frame.top.menu({presentation:'bar', slots:'home,|,stackButtons,*,current'});
        const pages = frame.center.stackContainer({selectedPage:'^.page'});
        const notes = pages.contentPane({pageName:'notes', title:'Notes', padding:'1rem'});
        notes.p('This bar finds its nearest parent Stack.');
        notes.menu({presentation:'bar', slots:'parentStackButtons'});
        notes.textbox({lbl:'Note', value:'^.note', live:true});
        const review = pages.contentPane({pageName:'review', title:'Review', padding:'1rem'});
        review.p('Your note');
        review.p('^.note');
        const scratch = pages.contentPane({pageName:'draft', title:'Draft', padding:'1rem',
            closable:true, onClose:'return "Close the Draft page?"'});
        scratch.p('Close Draft with the cross. Home and the current page name stay in the bar.');
        demo.p('Standalone control linked by Source reference');
        demo.stackButtons({stack:pages});
    }

    slot_home(bar) {
        bar.menuline({group:true}).button('Home', {action:"this.SET('.page', 'notes')"});
    }

    slot_current(bar) {
        bar.menuline({group:true}).span('^.page');
    }
}
