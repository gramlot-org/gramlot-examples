import {MultiFramePage} from '@gramlot/gramlot/page';

export class Page extends MultiFramePage {
    static title = 'Gramlot galleries';

    menubar(bar) {
        this.openframe(bar, {caption: 'Tutorial', icon: 'play', url: '/tutorial_gallery/'});
        this.openframe(bar, {caption: 'Base', icon: 'home', url: '/gallery/'});
        this.openframe(bar, {caption: 'Chart', icon: 'chart', url: '/chart_gallery/'});
        this.openframe(bar, {caption: 'Advanced', icon: 'code', url: '/advanced_gallery/'});
        bar.spacer({flex: 1});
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
