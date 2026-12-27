/** The page class of the lessons of the galleries. The Python counterpart is gallery_page.py. */
import {markdownPath} from './localized.js';
import {sourceRoot, resolveSourceFiles} from '../index.js';
import {readdirSync, readFileSync, realpathSync} from 'node:fs';
import {dirname, basename, extname, relative, sep} from 'node:path';
import {fileURLToPath} from 'node:url';
import {Bag} from '@gramlot/gramlot';
import {Page} from '@gramlot/gramlot/page';
import {INDEX} from './lesson-url.js';
import {offlineLesson} from './serverless.js';
import {logo, sourceIcons} from './source-icons.js';
import {galleryLesson} from './gallery-lesson.js';

const SAVED = "window.location.reload()";
const SAVE_ERROR = "this.SET('.status', error.message)";
const REVERT = "this.SET('.javascript', saved); this.SET('.status', 'The last saved text is back.')";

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
 * The index selects `data,gallery`. The first wrapper loads initial Data. The second
 * prepares the surrounding controls and passes the example container to the next stage.
 * Each gallery folder owns a storage mount named after its section.
 * The page above the lesson sends its settings: they arrive below `_gramlot.settings` in the Data of the
 * lesson. The label position (`lbl_position`) is the default of the fields of the lesson. The touch mode
 * (`touchMode`) goes to the browser method `gramlot.gallery.setTouchMode` (`gallery_page.js`).
 */
export function galleryPageClass(Base) {
    class GalleryPage extends galleryLesson(Base) {
        // The browser logic in `gallery_page.js`, beside this file.
        static sourceIcons = {...sourceIcons, serverless:logo};
        static module_url = import.meta.url;
        static js_requires = 'gallery_page,editorial,gallery_view';
        static css_requires = 'tree-inset';

        get lessonGallery() {
            return this.application.lessonGallery(realpathSync(fileURLToPath(this.constructor.module_url)));
        }

        lessonPath() {
            const pageFile = realpathSync(fileURLToPath(this.constructor.module_url));
            return relative(realpathSync(this.lessonGallery.pagesRoot), pageFile)
                .replace(/\.[^./\\]+$/, '').split(sep).join('/');
        }

        get remoteEdit() { return this.lessonGallery.remoteEdit; }

        lessonCard(lesson) {
            return JSON.parse(this.storage.node(`${this.lessonGallery.code}:${lesson}.json`).readText());
        }

        lessonData(lesson) {
            const data = this.storage.node(`${this.lessonGallery.code}:${lesson}_data.tytx`);
            return data.exists() ? data.readText() : null;
        }

        overviews() {
            const texts = new Bag();
            for (const file of readdirSync(this.lessonGallery.pagesRoot, {recursive: true}).sort()) {
                const path = file.split(sep).join('/');
                // Translated resources are not folders of the gallery.
                if (!path.endsWith('/' + INDEX + '.md') || path.split('/').some(part => part.endsWith('_localized'))) continue;
                const key = path.slice(0, -3);
                const resource = markdownPath(this.lessonGallery.pagesRoot, path, this.language);
                const text = this.storage.node(`${this.lessonGallery.code}:${resource}`).readText();
                texts.setItem(key, this.lessonGallery.lessonLinks(key, text));
            }
            return texts;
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
            frame.contentPane({region: 'center'}).codeMirror({value: '^.javascript', language, height: '100%', box_height: '100%'});
        }

        /**
         * Save `content` as the JavaScript file of `lesson`; return the new revision of the file.
         *
         * The application refuses the call when its `remoteEdit` is false.
         */
        lesson_save({lesson, content, revision}) {
            if (lesson !== this.lessonPath()) throw new Error('A lesson can only save its own file');
            return this.lessonGallery.lessonSave(lesson, content, revision);
        }

        /**
         * Return the texts of the files of `lesson` that exist, from the storage mount of the gallery.
         *
         * `lesson` is the path of the lesson below the pages folder, without extension. The Bag has
         * `explanation` for `foo.md` and one item for each file of `codeFiles`.
         */
        offlineLesson(lesson) {
            if (!this.lessonGallery.remoteEdit) return offlineLesson(this.lessonGallery.code + '/' + lesson);
        }

        lessonTexts(lesson, card) {
            const texts = new Bag();
            const approved = process.env.GRAMLOT_EDITORIAL_KEYS;
            if ((approved === '*' && card.key) || (approved || process.env.GRAMLOT_LIVE_LESSONS)?.split(',').includes(card.key)) {
                texts.setItem('liveKey', card.key);
                if (approved) {
                    texts.setItem('approvedOnly', true);
                    texts.setItem('editorialBundle', approved === '*');
                }
                else if (process.env.GRAMLOT_LIVE_CODE === '1') texts.setItem('liveHost', 'javascript');
                texts.setItem('summary', card.description);
            }
            const files = [['explanation', '.md'], ...this.constructor.codeFiles.map(([caption, suffix]) => [caption.toLowerCase(), suffix])];
            for (const [name, suffix] of files) {
                const resource = suffix === '.md' ? markdownPath(this.lessonGallery.pagesRoot, lesson + suffix, this.language) : lesson + suffix;
                const file = this.storage.node(`${this.lessonGallery.code}:${resource}`);
                if (file.exists()) texts.setItem(name, file.readText());
            }
            if (card.sourceFiles) {
                const directory = sourceRoot(dirname(this.lessonGallery.pagesRoot), [card]);
                resolveSourceFiles(directory, card.sourceFiles).forEach((path, i) => {
                    const [, , language] = this.constructor.codeFiles.find(([, suffix]) => suffix === extname(path));
                    texts.setItem(`helper_${i}`, readFileSync(path, 'utf8'), {title: basename(path), language});
                });
            }
            if (texts.getNode('explanation') !== null) {
                texts.setItem('explanation', this.lessonGallery.lessonLinks(lesson, texts.getItem('explanation')));
            }
            if (this.lessonGallery.remoteEdit) {
                texts.setItem('saved', texts.getItem('javascript'));
                texts.setItem('revision', this.lessonGallery.lessonDocument(lesson).revision);
                texts.setItem('status', '');
            }
            return texts;
        }
    }
    GalleryPage.registerEndpoint('lesson_save');
    return GalleryPage;
}

export const GalleryPage = galleryPageClass(Page);
