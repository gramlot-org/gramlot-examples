import {Bag, MultiFramePage} from '@gramlot/gramlot/page';
import {Page as Tutorial} from '../tutorial_gallery/pages/index.js';
import {Page as Base} from '../pages/index.js';
import {Page as Chart} from '../chart_gallery/pages/index.js';
import {Page as Advanced} from '../advanced_gallery/pages/index.js';
import {Page as Examples} from '../examples_gallery/pages/index.js';

function* searchChoices(branch, frame, path) {
    for (const item of branch.getNodes()) {
        if (item.value instanceof Bag) yield* searchChoices(item.value, frame, [...path, item.attr.title]);
        else yield `${frame}|${item.attr.url}:${item.attr.title}  ·  ${path.join(' › ')}`;
    }
}

export class Page extends MultiFramePage {
    static title = 'Gramlot galleries';

    static galleries = [
        {index: Tutorial, caption: 'Tutorial', icon: 'play', url: '/tutorial_gallery/'},
        {index: Base, caption: 'Base', icon: 'home', url: '/gallery/'},
        {index: Chart, caption: 'Chart', icon: 'chart', url: '/chart_gallery/'},
        {index: Advanced, caption: 'Advanced', icon: 'code', url: '/advanced_gallery/'},
        {index: Examples, caption: 'Examples', icon: 'layers', url: '/examples_gallery/'},
    ];

    menubar(bar) {
        for (const {caption, icon, url} of this.constructor.galleries) this.openframe(bar, {caption, icon, url});
        bar.spacer({flex: 1});
        // Static exports provide their own frame list without hosted index pages.
        if (this.constructor.galleries.some(entry => entry.index)) {
            bar.menuline({id:'gallery-search-button', caption:'Search all galleries', icon:'search',
                action:"this.SET('.searchOpen', true)"});
        }
        this.opensettings(bar);
    }

    center(pane) {
        super.center(pane);
        const choices = [];
        for (const [i, {code, caption}] of this.frames.entries()) {
            const {index} = this.constructor.galleries[i];
            if (!index) continue;
            choices.push(...searchChoices(index.navigation, code, [caption]));
            const child = pane.value.getNodeByAttr('id', `${this.constructor.shellId}-${code}-iframe`);
            child.setAttr({onStarted:`this.SET('.ready.${code}', true)`});
            pane.dataController({func:'openSearchResult', choice:'^.searchChoice', frame:code,
                ready:`^.ready.${code}`, target:child});
        }
        if (!choices.length) return;
        const dialog = pane.dialog({nodeId:'gallerySearch', title:'Search all galleries', open:'^.searchOpen',
            width:'min(calc(var(--gramlot-search-width) + 26px), 92vw)', height:'110px'});
        const field = dialog.frame.center.formlet({columns:1, padding:'12px'}).filteringSelect({
            id:'gallery-search', variant:'search', value:'^.searchChoice', values:choices.join('\n'), separator:'\n',
            placeholder:'Search by title or path', aria_label:'Search by title or path'});
        pane.dataController({func:'focusSearch', subscribe_gallerySearch_opened:true, field});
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
