/** The page class of the lessons of the galleries. The Python counterpart is gallery_page.py. */
import {realpathSync} from 'node:fs';
import {relative, sep} from 'node:path';
import {fileURLToPath} from 'node:url';
import {fromTytx} from '@gramlot/gramlot';
import {Page} from '@gramlot/gramlot/page';

/**
 * The common behaviour of the lessons of the galleries.
 *
 * A lesson is `class Page extends GalleryPage` and writes its `main`. The introduction of a folder,
 * `00-index.js`, is a `GalleryPage` too. The lesson `foo.js` has these files beside it:
 *
 * - `foo.py` and `foo.rs`: the same page in the other languages;
 * - `foo_aux.js`: the browser file of the lesson, loaded without declaration;
 * - `foo.css`: the style sheet of the lesson, loaded without declaration;
 * - `foo.json`: the card of the lesson;
 * - `foo_data.tytx`: the start data of the lesson.
 *
 * `GalleryPage` has `mainWrapper`: the server calls it in place of the `main` of the lesson. It reads
 * the card and the start data from the storage mount of the gallery (`lessonRoot`), then it calls `main`.
 * The application class of the gallery adds that mount: its name is the `code` of the application.
 * The page above the lesson sends its settings: they arrive below `_gramlot.settings` in the Data of the
 * lesson. The label position (`lbl_position`) is the default of the fields of the lesson. The touch mode
 * (`touchMode`) goes to the browser method `gramlot.gallery.setTouchMode` (`gallery_page.js`).
 */
export class GalleryPage extends Page {
    // The files `gallery_page.js` and `gallery_page.css`, beside this file.
    static module_url = import.meta.url;
    static js_requires = 'gallery_page';
    static css_requires = 'gallery_page';

    /** The server calls this method in place of `main`: prepare the lesson, then call its `main`. */
    mainWrapper(root) {
        return this.main(this.lessonRoot(root));
    }

    /**
     * Write the start data and the controller of the touch mode; return the element that receives the lesson.
     *
     * A page with no application, or an application with no storage mount of its own, gets `root`
     * with no change: the lesson then works as a plain page.
     */
    lessonRoot(root) {
        if (this.application === null || !this.storage.hasMount(this.application.code)) return root;
        root.dataController({func: 'gramlot.gallery.setTouchMode', mode: '^_gramlot.settings.touchMode'});
        const data = this.lessonFile('_data.tytx');
        if (data.exists()) {
            for (const node of fromTytx(data.readText()).getNodes()) {
                root.dataSetter({destination_path: node.label, value: node.getValue()});
            }
        }
        const card = this.lessonFile('.json');
        // The introduction of a folder, `00-index.js`, can be without a card.
        if (card.exists() && JSON.parse(card.readText()).presentation === 'content') {
            return root.main({class: 'example-page stack'});
        }
        return root;
    }

    /** The storage node of the file `foo<suffix>` beside the file `foo.js` of the lesson.
     * The class of the lesson says its file with `module_url`; Python reads it from the module of the class. */
    lessonFile(suffix) {
        const application = this.application;
        const pageFile = realpathSync(fileURLToPath(this.constructor.module_url));
        const lesson = relative(realpathSync(application.gramlotServer.pagesDir), pageFile)
            .replace(/\.[^./\\]+$/, '').split(sep).join('/');
        return this.storage.node(`${application.code}:${lesson}${suffix}`);
    }
}
