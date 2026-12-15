/** Introduction to a gallery lesson group. */
import {GalleryPage} from '@gramlot/gramlot-examples/gallery';

export class Page extends GalleryPage {
    static title = "Numbers and sliders";

    main(root) {
        const main_content = root.main({class:"example-page stack", padding:"24px"});
        main_content.h1(this.constructor.title);
        main_content.p("Enter a number directly, turn a dial or choose a star rating. Explore how bounds and step size affect the value in Data.");
        main_content.p("Expand this group in the navigation and choose a lesson. Each lesson includes a working example, an explanation and its source code.");
        const lessons = main_content.ul();
        { const item = lessons.li(); item.strong("Sliders"); item.p("The horizontal and vertical sliders share a level. Compare the 2D slider, which holds its position, with a joystick that returns to the center."); }
        { const item = lessons.li(); item.strong("Number editing"); item.p("Try a comma decimal, an integer and an exact Decimal. Invalid text stays in the field without changing Data."); }
    }
}
