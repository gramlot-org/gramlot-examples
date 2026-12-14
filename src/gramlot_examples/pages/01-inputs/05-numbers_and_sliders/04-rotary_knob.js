import {GalleryPage} from '@gramlot/gramlot-examples/gallery';

export class Page extends GalleryPage {
    main(root) {
        const form = root.formlet({datapath:"level", columns:2, col_min_width:"9rem", max_width:"32rem"});
        form.checkbox({lbl:"Slider style", label:"Thin track", value:"^.thin", default:true});
        form.checkbox({lbl:"Readout", label:"Show value", value:"^.showValue", default:true});
        const scale = {value:"^.amount", min:0, max:5, step:0.25, live:true, showValue:"^.showValue"};
        form.knob({lbl:"Dial", default:2.5, ...scale});
        form.horizontalSlider({lbl:"Level", thin:"^.thin", ...scale});
    }
}
