import {collections} from './collections.js';
/** Node integration: provide original example text to the browser-safe gallery UI. */
import {readFileSync} from 'node:fs';
import {basename, extname, join} from 'node:path';
import {availableFilters, buildGallery, navigationDirectory, resolveSourceFiles} from '../index.js';
import {otherSourceVersions} from './source-versions.js';
import {Bag} from '@gramlot/gramlot';
import {IndexPage} from '@gramlot/gramlot/page';

/** An environment subclass sets `catalogs`, the pairs `[catalog.json, pages folder]` of `buildGallery`. */
export class Page extends IndexPage {
    static title = 'Gramlot examples';
    static installable = true;
    static appIcon = '/assets/branding/app-icon.png';
    static gramlots = collections;
    static logoUrl = '/assets/branding/svg/gramlot-horizontal-primary.svg';
    static catalogs = [];
    /** The filters that match at least one lesson of this host, the first one being the default. */
    static get filters() { return availableFilters(buildGallery({catalogs: this.catalogs})); }
    static get navigation() {
        const tree = new Bag();
        for (const family of this.families) {
            const branch = new Bag();
            for (const lesson of family.examples) {
                branch.setItem(lesson.key, null, {title: lesson.title, url: lesson.frameUrl});
            }
            tree.setItem(family.key, branch, {title: family.title});
        }
        return tree;
    }

    navigation_section({directory, filter = null}) {
        return navigationDirectory(directory, this.constructor.catalogs, filter);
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
