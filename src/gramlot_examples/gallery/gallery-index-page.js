/** The index page class of the galleries. The Python counterpart is gallery_index_page.py. */
import {posix} from 'node:path';
import {Bag} from '@gramlot/gramlot';
import {IndexPage} from '@gramlot/gramlot/page';
import {INDEX} from './catalog-navigation.js';

// The callbacks of the Save call and the action of Revert: inline code of the browser.
const SAVED = "this.SET('.saved', content); this.SET('.status', 'Saved. The example starts again from its first state.')";
const SAVE_ERROR = "this.SET('.status', error.message)";
const REVERT = "this.SET('.javascript', saved); this.SET('.status', 'The last saved text is back.')";
// The action of the inspector symbol: show the example, then call the command of the page in the frame.
const INSPECT = "this.SET('.panel', 'example'); frame.contentWindow.gramlot.dev.openInspector()";

/**
 * The index page of a gallery: the navigation of the lessons and the tab of each lesson.
 *
 * A gallery folder has `index.js` with `class Page extends GalleryIndexPage`. The page gives its `title` and
 * its `navigation`: `catalogNavigation` makes the navigation from the catalogue of the gallery.
 *
 * A lesson opens in a tab of the index. The tab starts with the title and the description of the lesson,
 * from the card `foo.json`. The symbol beside the title opens the inspector on the page of the lesson
 * (`gramlot.dev.openInspector`). Below them the tab has three panels:
 *
 * - `Example`: the page of the lesson, in a frame;
 * - `Explanation`: the file `foo.md` of the lesson `foo.js`. A link of the text to another lesson
 *   opens that lesson in the index: the application gives the address of the lesson (`lessonLinks`) and
 *   the browser method `gramlot.gallery_index.showExplanation` (`gallery_index_page.js`) writes the text;
 * - `Code`: the files of the lesson, one tab for each file that exists.
 *
 * The entry `Overview` of a branch of the navigation opens the introduction of its folder in a tab: the
 * file `00-index.js` or `00-index.md`. See `introduction`.
 *
 * While no lesson is open, the center shows the introduction of the gallery: the page `00-index.js` of the
 * pages folder (`indexUrl`).
 *
 * The page reads the files from the storage mount of the gallery, which the application class of the gallery
 * adds. The texts are in the Data of the index page, below `lessons` at the page `datapath`. The page of the
 * lesson has only the example: it does not receive these texts.
 *
 * When the application has `remoteEdit` true, the `JavaScript` tab of `Code` has `Save` and `Revert`.
 * `Save` writes the file of the lesson on the server, then the example starts again. The other files are
 * read-only. See `galleryApplicationClass`.
 */
export class GalleryIndexPage extends IndexPage {
    static sidebarTools = ['navigation'];
    // The introduction of the gallery, `00-index.js` of its pages folder, fills the center while no lesson is open.
    static indexUrl = INDEX;
    // The files `gallery_index_page.js` and `gallery_index_page.css`, beside this file.
    static module_url = import.meta.url;
    static js_requires = 'gallery_index_page';
    static css_requires = 'gallery_index_page';
    // The files of the Code panel: the title of the tab, the suffix of the file and the language of the text.
    static codeFiles = [['Python', '.py', 'gramlot-py'], ['JavaScript', '.js', 'gramlot-js'], ['Rust', '.rs', 'gramlot-rs'],
        ['Logic', '_aux.js', 'javascript'], ['CSS', '.css', 'css']];

    behavior(shell) {
        super.behavior(shell);
        shell.dataController({func: 'gramlot.gallery_index.openLesson', subscribe_galleryOpen: true,
            navigation: '=.navigation', tree: shell.value.getNode('frame.left.tree')});
    }

    /**
     * Write the tab of the lesson of `node`: the example, the explanation and the code.
     *
     * A page with no application, or an application with no storage mount of its own, writes only the frame
     * of the lesson, as `IndexPage` does.
     */
    panel(pane, node) {
        if (this.application === null || !this.storage.hasMount(this.application.code)) return super.panel(pane, node);
        const {datapath, codeFiles} = this.constructor;
        const lesson = node.attr.url;
        if (posix.basename(lesson) === INDEX) return this.introduction(pane, node);
        const card = JSON.parse(this.storage.node(`${this.application.code}:${lesson}.json`).readText());
        const title = card.title;
        const texts = this.lessonTexts(lesson);
        pane.dataSetter({destination_path: `.lessons.${node.label}`, value: texts, datapath});
        const frame = pane.borderContainer({height: '100%', datapath: `${datapath}.lessons.${node.label}`});
        const header = frame.contentPane({region: 'top', padding: '8px 16px'}).header();
        const heading = header.div({display: 'flex', align_items: 'center', gap: '8px'});
        heading.h2(title, {margin: '0', font_size: '1.25rem'});
        header.p('In this example: ' + card.description, {margin: '4px 0 0'});
        const tabs = frame.contentPane({region: 'center'}).tabContainer(
            {tabMode: 'underline', height: '100%', selectedPage: '^.panel'});
        const example = tabs.contentPane({title: 'Example', pageName: 'example', height: '100%', overflow: 'hidden',
            detachable: true});
        let lessonFrame;
        if (this.application.remoteEdit) {
            // A new revision of the JavaScript file changes the address of the frame: the example starts again.
            example.dataFormula({result_path: '.frame_url', formula: "lesson + '?gallery_revision=' + revision", lesson,
                revision: '^.revision', _init: true});
            lessonFrame = this.openframe(example, {caption: title, url: '^.frame_url'});
        } else {
            lessonFrame = this.openframe(example, {caption: title, url: lesson});
        }
        heading.button({icon: 'inspector', aria_label: 'Inspector', title: 'Inspector', action: INSPECT,
            frame: lessonFrame.builder.reference(lessonFrame, 'dom')});
        if (texts.getNode('explanation') !== null) {
            this.explanation(tabs.contentPane({title: 'Explanation', pageName: 'explanation', height: '100%',
                overflow: 'auto', detachable: true}));
        }
        const code = tabs.contentPane({title: 'Code', pageName: 'code', height: '100%', detachable: true});
        const files = code.tabContainer({tabMode: 'underline', height: '100%'});
        for (const [caption, , language] of codeFiles) {
            const name = caption.toLowerCase();
            if (texts.getNode(name) === null) continue;
            const file = files.contentPane({title: caption, pageName: name, height: '100%'});
            if (name === 'javascript' && this.application.remoteEdit) this.javascriptEditor(file, lesson, language);
            else file.codeMirror({value: `^.${name}`, language, readonly: true, height: '100%'});
        }
    }

    /**
     * Write the tab of the introduction of a folder: `node` is the entry `Overview` of a branch.
     *
     * The file `00-index.js` of the folder is a page: the tab has that page in a frame. A folder with
     * no `00-index.js` has the Markdown file `00-index.md`: the tab has that text.
     */
    introduction(pane, node) {
        const {datapath} = this.constructor;
        const lesson = node.attr.url;
        if (this.storage.node(`${this.application.code}:${lesson}.js`).exists()) return super.panel(pane, node);
        const text = this.storage.node(`${this.application.code}:${lesson}.md`).readText();
        pane.dataSetter({destination_path: `.lessons.${node.label}.explanation`,
            value: this.application.lessonLinks(lesson, text), datapath});
        this.explanation(pane.contentPane({height: '100%', overflow: 'auto',
            datapath: `${datapath}.lessons.${node.label}`}));
    }

    /**
     * Write in `pane` the Markdown text at `explanation` of the datapath of `pane`.
     *
     * A click on a link to a lesson of the navigation opens that lesson in the index.
     */
    explanation(pane) {
        const {datapath} = this.constructor;
        const text = pane.div({class: 'gallery-explanation'});
        // `_onBuilt`: the controller runs when the element of the text is in the page.
        pane.dataController({func: 'gramlot.gallery_index.showExplanation', text: '=.explanation',
            target: text.builder.reference(text, 'dom'),
            navigation: `=${datapath}.navigation`,
            selection: `${datapath}.navigationSelection`, _onBuilt: true});
    }

    /**
     * Write the JavaScript file of `lesson` as a text that the user changes, with `Save` and `Revert`.
     *
     * The Data of the lesson has the text in `javascript`, the last saved text in `saved` and the revision
     * of the file in `revision`. `Save` writes the new revision. The Python method is `python_editor`:
     * each language saves the file of the lesson in that language.
     */
    javascriptEditor(pane, lesson, language) {
        pane.dataFormula({result_path: '.unchanged', formula: 'javascript == saved', javascript: '^.javascript',
            saved: '^.saved', _init: true});
        const frame = pane.borderContainer({height: '100%'});
        const bar = frame.contentPane({region: 'top', padding: '6px'});
        bar.button('Save', {disabled: '^.unchanged'}).dataRpc(
            {method: 'lesson_save', result_path: '.revision', lesson, content: '=.javascript', revision: '=.revision',
                _onResult: SAVED, _onError: SAVE_ERROR});
        bar.button('Revert', {disabled: '^.unchanged', saved: '=.saved', action: REVERT, margin_left: '6px',
            ask: {title: 'Revert', msg: 'Discard the changes and go back to the last saved text?'}});
        bar.span('^.status', {role: 'status', margin_left: '12px'});
        frame.contentPane({region: 'center'}).codeMirror({value: '^.javascript', language, height: '100%'});
    }

    /**
     * Save `content` as the JavaScript file of `lesson`; return the new revision of the file.
     *
     * The application refuses the call when its `remoteEdit` is false.
     */
    lesson_save({lesson, content, revision}) {
        return this.application.lessonSave(lesson, content, revision);
    }

    /**
     * Return the texts of the files of `lesson` that exist, from the storage mount of the gallery.
     *
     * `lesson` is the path of the lesson below the pages folder, without extension. The Bag has
     * `explanation` for `foo.md` and one item for each file of `codeFiles`.
     */
    lessonTexts(lesson) {
        const texts = new Bag();
        const files = [['explanation', '.md'], ...this.constructor.codeFiles.map(([caption, suffix]) => [caption.toLowerCase(), suffix])];
        for (const [name, suffix] of files) {
            const file = this.storage.node(`${this.application.code}:${lesson}${suffix}`);
            if (file.exists()) texts.setItem(name, file.readText());
        }
        if (texts.getNode('explanation') !== null) {
            texts.setItem('explanation', this.application.lessonLinks(lesson, texts.getItem('explanation')));
        }
        if (this.application.remoteEdit) {
            texts.setItem('saved', texts.getItem('javascript'));
            texts.setItem('revision', this.application.lessonDocument(lesson).revision);
            texts.setItem('status', '');
        }
        return texts;
    }
}
GalleryIndexPage.registerEndpoint('lesson_save');
