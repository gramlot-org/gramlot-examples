import {collections} from './collections.js';
/** Node integration: provide original example text to the browser-safe gallery UI. */
import {readFileSync} from 'node:fs';
import {basename, extname, join} from 'node:path';
import {availableFilters, buildGallery, navigationDirectory, resolveSourceFiles} from '../index.js';
import {otherSourceVersions} from './source-versions.js';
import {GalleryPage} from './gallery-page.js';

/** An environment subclass sets `catalogs`, the pairs `[catalog.json, pages folder]` of `buildGallery`. */
export class Page extends GalleryPage {
    static gramlots = collections;
    static logoUrl = '/assets/branding/svg/gramlot-horizontal-primary.svg';
    static catalogs = [];
    /** The filters that match at least one lesson of this host, the first one being the default. */
    static get filters() { return availableFilters(buildGallery({catalogs: this.catalogs})); }
    static get navigation() { return this.navigationRoot(); }
    static navigationRoot(filter = null) {
        return this.rootNavigation(navigationDirectory('', this.catalogs, filter));
    }
    navigation_section({directory, filter = null}) {
        const {catalogs} = this.constructor;
        return directory === '' ? this.constructor.navigationRoot(filter) : navigationDirectory(directory, catalogs, filter);
    }

    static get families() {
        const {families, routes} = buildGallery({catalogs: this.catalogs});
        return families.map(({key, title, group, folder, path, examples, sourceRoot}) => {
            const read = name => readFileSync(join(path, name), 'utf8');
            return {
                key, title, group, folder, get readme() { return read('README.md'); },
                examples: examples.map(example => {
                    const item = {
                        key: example.key, presentation: example.presentation, title: example.title,
                        description: example.description, folder: example.folder, frameUrl: routes[example.key].url,
                        get readme() { return read(`${example.folder}.md`); },
                        get otherSources() {
                            const helpers = example.sourceFiles ? resolveSourceFiles(sourceRoot, example.sourceFiles) : [];
                            return otherSourceVersions(join(path, example.folder), 'JavaScript', helpers);
                        },
                        get source() { return example.requires?.includes('python') ? null : read(`${example.folder}.js`); },
                    };
                    if (Object.hasOwn(example, 'sourceFiles')) Object.defineProperty(item, 'sourceFiles', {
                        enumerable: true,
                        get() {
                            return resolveSourceFiles(sourceRoot, example.sourceFiles)
                                .filter(path => extname(path) === '.js')
                                .map(path => ({name: basename(path), content: readFileSync(path, 'utf8')}));
                        },
                    });
                    return item;
                }),
            };
        });
    }
}

Page.registerEndpoint('navigation_section');
