import {GalleryPage} from '@gramlot/gramlot-examples/gallery';

export class Page extends GalleryPage {
    main(root) {
        const fields = root.formlet({columns:1, datapath:"contact", lbl_position:"L", box_c_width:"100%"});
        fields.textbox({lbl:"Name", value:"^.name", live:true});
        fields.div("^.name", {lbl:"Preview"});
    }
}
