import {Page as BasePage} from '@gramlot/gramlot/page';

export class Page extends BasePage {
    main(root) {
        const pane = root.main({datapath:'variables', class:'page stack'});
        pane.h1('Theme CSS variables');
        pane.p('Double-click a Value cell or press F2 to edit it. Changes preview on this page until you reload.');
        pane.cssVariableEditor({height:'78dvh'});
    }
}
