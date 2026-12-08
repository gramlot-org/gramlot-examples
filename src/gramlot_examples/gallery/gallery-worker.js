/** Browser build of the lesson base. Each Worker owns only its own read-only resources. */
import {Bag, Page} from '@gramlot/gramlot/page';
import {galleryLesson} from './gallery-lesson.js';
export {GalleryIndexPage} from './gallery-index-page.js';

/** Extra catalogues may contribute ordinary Page classes, including the create template. */
export const embeddedLesson = Base => class extends galleryLesson(Base) {
    get remoteEdit() { return false; }
    lessonPath() { return this.constructor.lesson.path; }
    lessonCard() { return this.constructor.lesson.card; }
    lessonData() { return this.constructor.lesson.data; }
    lessonTexts() { return Bag.fromTytx(this.constructor.lesson.texts); }
    overviews() { return Bag.fromTytx(this.constructor.lesson.overviews); }
};

export class GalleryPage extends embeddedLesson(Page) {}
