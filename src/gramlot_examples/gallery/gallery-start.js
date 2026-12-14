/** The common frame menu and settings for hosted and offline galleries. */
import {MultiFramePage} from '@gramlot/gramlot/page';

export class GalleryStart extends MultiFramePage {
    static title = 'Gramlot galleries';

    galleryFrames(bar) {
        for (const {caption, icon, url} of this.constructor.galleries) this.openframe(bar, {caption, icon, url});
        bar.spacer({flex: 1});
    }

    menubar(bar) {
        this.galleryFrames(bar);
        this.opensettings(bar);
    }

    settings(pane) {
        const fields = super.settings(pane);
        // The frames of `MultiFramePage` and of `IndexPage` have `copy_paths: '_gramlot.settings'`:
        // the galleries and the lessons receive these settings.
        fields.filteringSelect({validate_notnull: true, lbl: 'Label position', id: 'gallery-label-position',
            value: '^_gramlot.settings.lbl_position', default: 'TL',
            values: 'TL:Top left,TC:Top center,TR:Top right,'
                + 'L:Left,R:Right,BL:Bottom left,BC:Bottom center,BR:Bottom right'});
        fields.filteringSelect({validate_notnull: true, lbl: 'Touch mode', id: 'gallery-touch-mode',
            value: '^_gramlot.settings.touchMode', default: 'auto',
            values: 'auto:Automatic,on:On,off:Off'});
        return fields;
    }
}
