/** Introduction to a gallery lesson group. */
import {Page as BasePage} from '@gramlot/gramlot/page';

export class Page extends BasePage {
    static title = "Checkboxes and switches";

    main(root) {
        const main_content = root.main({class:"example-page stack", padding:"24px"});
        main_content.h1(this.constructor.title);
        main_content.p("Use Boolean fields to compare two presentations of one preference. Use checkBoxText when several choices may be true at once. Hierarchical choices shows what happens when a checked branch loads its children.");
    }
}
