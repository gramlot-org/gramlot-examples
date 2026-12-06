import {GalleryPage} from '@gramlot/gramlot-examples/gallery';

export class Page extends GalleryPage {
    main(root) {
        const levels = root.contentPane({datapath: "sliders"});
        const options = levels.details();
        options.summary("Options");
        const controls = options.formlet({columns: 2, col_min_width: "10rem", max_width: "32rem"});
        controls.checkbox({id: "live", value: "^.live", label: "Update while dragging", default: true});
        controls.checkbox({id: "locked", value: "^.locked", label: "Disable sliders", default: false});
        controls.checkbox({id: "thin", value: "^.thin", label: "Thin track", default: false});
        controls.checkbox({id: "showValue", value: "^.showValue", label: "Show value on thumb", default: true});

        const fields = levels.formlet({columns: 2, col_min_width: "8rem", max_width: "32rem"});
        fields.horizontalSlider({id: "level", value: "^.level", lbl: "Horizontal level", min: 0, max: 100, step: 5, live: "^.live", disabled: "^.locked", thin: "^.thin", showValue: "^.showValue", default: 50});
        fields.verticalSlider({id: "level-copy", value: "^.level", lbl: "Vertical level", min: 0, max: 100, step: 5, live: "^.live", disabled: "^.locked", thin: "^.thin", showValue: "^.showValue"});
        levels.p("^.level", {id: "level-value", mask: "Level: {}"});
    }
}
