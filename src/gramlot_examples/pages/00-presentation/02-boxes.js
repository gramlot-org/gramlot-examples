import {GalleryPage} from '@gramlot/gramlot-examples/gallery';

export class Page extends GalleryPage {
    main(root) {
        const form = root.formlet({datapath: "boxes", columns: 1, max_width: "30rem"});
        form.radioButtonText({lbl: "Width", value: "^.width", cols: 2,
            values: "16rem:Narrow,26rem:Wide"});
        form.radioButtonText({lbl: "Padding", value: "^.padding", cols: 2,
            values: "4px:Compact,16px:Roomy"});
        form.radioButtonText({lbl: "Surface", value: "^.surface", cols: 2,
            values: "var(--gramlot-surface-subtle):Subtle,var(--gramlot-selected):Selected"});
        const summary = form.div({lbl: "Dispatch note", box_width: "^.width", box_max_width: "100%",
            box_padding: "^.padding", box_background: "^.surface"});
        summary.p("Delivery instructions");
        summary.p("Leave the parcel at the service desk beside the main entrance.");
    }
}
