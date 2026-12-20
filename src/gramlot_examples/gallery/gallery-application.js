/** The application class of a gallery, for the adapter of gramlot-js-server.
 * The Python counterpart is gallery_application.py. */
import {createHash} from 'node:crypto';
import {realpathSync} from 'node:fs';
import {fileURLToPath} from 'node:url';
import {VisualEditorDocuments} from '@gramlot/gramlot-js-server/visual-editor';
import {lessonLinks} from './catalog-navigation.js';
export {MARKDOWN_FILE_LINK} from './catalog-navigation.js';
import {downloads} from './serverless.js';
import {collections} from './collections.js';

/**
 * The entry file of each collection of the gallery (`collections.js`), by its URL: an `assets` option of the
 * adapter. Python has no counterpart: the adapter of gramlot-py-server reads the files of a collection from
 * its package; the adapter of gramlot-js-server takes the file from `assets`.
 */
export function collectionAssets() {
    return Object.fromEntries(collections.map(collection => [collection.module, {type: 'text/javascript',
        file: fileURLToPath(new URL(`./dist/${collection.name}/assets/index.js`, import.meta.url))}]));
}

/**
 * Return the application class of a gallery for `adapterClass`.
 *
 * `adapterClass` is the adapter class of gramlot-js-server: `Application` of `node` or of `bun`. The class
 * adds the storage mount of the gallery in its constructor.
 *
 * The application has a storage mount of its own. The name of the mount is the `code` of the application.
 * The folder of the mount is the pages folder of the application. The site declares the application and
 * nothing about its storage.
 *
 * `GalleryPage` reads the card and the start data of a lesson from this mount.
 *
 * The option `remoteEdit: true` of the application in the site lets the lesson page save the JavaScript file
 * of a lesson. It is an option of the site, not a preference of the browser. Use it only on a local
 * server: the saved file is JavaScript code that the server runs. The default is `false`.
 *
 * The application knows the lessons of its pages folder. `lessonLinks` changes the links of the text
 * `foo.md` of a lesson: a link to the text of another lesson becomes the address of that lesson.
 *
 * Call the function one time for each site: each call makes a new class. Python has the class
 * `GalleryApplicationMixin` on the adapter class; JavaScript has no multiple inheritance, so the members of
 * the mixin are in the class that this function returns.
 */
export function galleryApplicationClass(adapterClass) {
    return class GalleryApplication extends lessonFiles(adapterClass) {
        constructor(pages, {remoteEdit = false, ...options} = {}) {
            // The server imports the page again at each request: a saved lesson runs at once.
            if (remoteEdit) options.reload = true;
            // The server gets the collections of the gallery with the collections of the site.
            super(pages, {...options, collections: [...collections, ...(options.collections ?? [])],
                assets: {...collectionAssets(), ...downloads(), ...options.assets}});
            this.remoteEdit = remoteEdit;
            this.addStorageMount();
        }

        /** Add the storage mount of the gallery: its name is the `code`, its folder is the pages folder. */
        addStorageMount() {
            this.storage.addMount({name: this.code, protocol: 'local', base_path: this.pagesRoot});
        }

        /** The pages folder of the gallery, as an absolute path. */
        get pagesRoot() { return realpathSync(this.gramlotServer.pagesDir); }

        lessonGallery(filename) { return this; }
    };
}

/** Shared lesson operations for a standalone folder or a section of the hosted application. */
function lessonFiles(Base) {
    return class extends Base {
        /**
         * The document service of the server for the JavaScript file of `lesson`.
         *
         * The storage refuses a path outside the pages folder. The service refuses a symbolic link. It saves
         * only when `remoteEdit` is true. Python has one file service for the pages folder
         * (`lesson_files`); the service of gramlot-js-server takes the files that it serves.
         */
        lessonFiles(lesson) {
            const file = this.storage.node(`${this.code}:${lesson}.js`).path;
            return new VisualEditorDocuments({files: {[lesson]: file}, remoteEdit: this.remoteEdit});
        }

        /**
         * Return the Markdown `text` of `lesson` with the address of a lesson in each link to a lesson.
         *
         * A link of the text to the file `bar.md` of a lesson `bar.js` becomes the path of that lesson below
         * the pages folder. The path of a link starts from the folder of `lesson`. The file `README.md` of
         * a folder is the text of the introduction `00-index` of that folder. A link to the Markdown file
         * `00-index.md` of a folder is the path of that introduction. A link to another file does not change.
         */
        lessonLinks(lesson, text) {
            return lessonLinks(lesson, text, path => this.storage.node(`${this.code}:${path}`).exists());
        }

        /**
         * Return the JavaScript file of `lesson`: its `content`, its `revision` and `writable`.
         *
         * `lesson` is the path of the lesson below the pages folder, without extension. The revision is the
         * SHA-256 of the file, as the document service computes it.
         */
        lessonDocument(lesson) {
            const bytes = this.storage.node(`${this.code}:${lesson}.js`).readBytes();
            return {content: bytes.toString('utf8'), revision: createHash('sha256').update(bytes).digest('hex'),
                writable: this.remoteEdit};
        }

        /**
         * Save `content` as the JavaScript file of `lesson`; return the new revision.
         *
         * `revision` is the revision that the browser read. The service refuses the text when the file on
         * the disk has another revision, and when the text has a JavaScript syntax error.
         */
        async lessonSave(lesson, content, revision) {
            return (await this.lessonFiles(lesson).save({key: lesson, content, revision})).revision;
        }
    };
}

export class LessonFolder extends lessonFiles(Object) {
    constructor(application, code, pages) {
        super();
        this.storage = application.storage;
        this.remoteEdit = application.remoteEdit;
        this.code = code;
        this.pagesRoot = realpathSync(pages);
        this.storage.addMount({name: code, protocol: 'local', base_path: this.pagesRoot});
    }
}
