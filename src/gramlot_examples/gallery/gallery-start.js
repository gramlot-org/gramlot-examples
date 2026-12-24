import {gallerySettings} from './settings.js';
/** The common frame menu and settings for hosted and offline galleries. */
import {MultiFramePage} from '@gramlot/gramlot/page';

export class GalleryStart extends MultiFramePage {
    static title = 'Gramlot galleries';
    static showTabs = false;

    galleryFrames(bar) {
        for (const {caption, icon, url} of this.constructor.galleries) this.openframe(bar, {caption, icon, url});
        bar.spacer({flex: 1});
    }

    opensettings(bar, options = {}) {
        return super.opensettings(bar, {...options, caption:'', tooltip:'Settings'});
    }

    menubar(bar) {
        this.galleryFrames(bar);
        this.opensettings(bar);
    }

    settings(options) {
        return gallerySettings(options);
    }
}
