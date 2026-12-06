import {GalleryPage} from '@gramlot/gramlot-examples/gallery';

export class Page extends GalleryPage {
    main(root) {
        const form = root.formlet({datapath:"review", columns:1, max_width:"24rem"});
        form.horizontalSlider({lbl:"Number of stars", value:"^.limit", default:5,
            min:1, max:10, step:1, thin:true, showValue:true, live:true});
        form.starRating({lbl:"Your rating", value:"^.score", max:"^.limit", default:3, live:true});
        form.p("^.score", {mask:"Rating: {}", role:"status"});
    }
}
