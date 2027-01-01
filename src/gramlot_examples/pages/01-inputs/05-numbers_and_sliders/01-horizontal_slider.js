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

        const pads = levels.formlet({columns:2, col_min_width:"8rem", max_width:"24rem"});
        pads.slider2d({id:"plane", lbl:"2D slider", point:"^.point", curve:"quadratic",
            min:-30, max:30, step:0.1, disabled:"^.locked"});
        pads.slider2d({id:"stick", lbl:"Joystick", point:"^.stick", variant:"joystick",
            min:-4, max:4, step:0.1, returnSpeed:"^.speed", returnEasing:"^.easing", disabled:"^.locked"});
        pads.span("^.point.x", {mask:"X: {}%"});
        pads.span("^.stick.x", {mask:"X: {}"});
        pads.span("^.point.y", {mask:"Y: {}%"});
        pads.span("^.stick.y", {mask:"Y: {}"});
        levels.dataFormula({result_path:".curves", formula:"'linear:' + linear + ',ease-in:' + easeIn + ',ease-out:' + easeOut + ',ease-in-out:' + easeInOut",
            linear:"Linear::[en]", easeIn:"Ease in::[en]", easeOut:"Ease out::[en]", easeInOut:"Ease in and out::[en]", _init:true});
        const settings = levels.formlet({columns:1, lbl_position:"L", max_width:"22rem"});
        settings.horizontalSlider({lbl:"Return speed", value:"^.speed", min:1, max:16, default:8,
            step:1, thin:true, live:true, showValue:true, width:"min(100%, 10rem)"});
        settings.filteringSelect({lbl:"Return curve", value:"^.easing", default:"ease-out",
            values:"^.curves",
            width:"min(100%, 12rem)", validate_notnull:true});
    }
}
