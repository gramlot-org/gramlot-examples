import {GalleryPage} from '@gramlot/gramlot-examples/gallery';

export class Page extends GalleryPage {
    main(root) {
        const form = root.formlet({datapath: "labels", columns: 1, max_width: "30rem"});
        form.radioButtonText({lbl: "Label position", value: "^.position", cols: 2,
            values: "TL:Above,L:Left"});
        form.input({type: "text", lbl: "First name", lbl_position: "^.position", value: "^.first"});
        form.textbox({lbl: "Last name", lbl_position: "^.position", value: "^.last"});
    }
}
