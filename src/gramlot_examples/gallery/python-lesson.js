import {Page as BasePage} from '@gramlot/gramlot/page';

export class Page extends BasePage {
    static title = 'Python lesson';

    main(root) {
        root.p('Open this lesson in the Python gallery to run it. You can read its Python source here in Code.');
    }
}
