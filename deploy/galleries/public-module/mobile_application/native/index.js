/** Entry point shared by the standalone device module and its static shell. */
import {Page as BasePage} from '@gramlot/gramlot/page';
import catalog from '../catalog.json' with {type:'json'};

export class Page extends BasePage {
    static title = catalog.title;

    main(root) {
        const pane = root.main({class:'device-page'});
        pane.h1(catalog.title);
        pane.p('Open the examples in the Capacitor application to use native device features.');
        for (const entry of catalog.entries) {
            if (!entry.requires.length) pane.p().a(entry.title, {href:'./' + entry.path});
        }
    }
}
