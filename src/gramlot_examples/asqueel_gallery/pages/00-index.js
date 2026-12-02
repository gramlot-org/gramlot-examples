import {Page as BasePage} from '@gramlot/gramlot/page';

export class Page extends BasePage {
    static title = 'Asqueel gallery';

    main(root) {
        const pane = root.main({padding:'24px', class:'gallery-directory-page'});
        pane.h1(this.constructor.title);
        pane.p('Explore the invoice model through read-only PostgreSQL queries. Start with a customer and follow the related invoices and products.');
    }
}
