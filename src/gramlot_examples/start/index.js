import {Bag} from '@gramlot/gramlot/page';
import {GalleryStart} from '../gallery/gallery-start.js';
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

export class Page extends GalleryStart {
    static galleries = [
        {index: Tutorial, caption: 'Tutorial', icon: 'play', url: '/tutorial_gallery/'},
        {index: Base, caption: 'Base', icon: 'home', url: '/gallery/'},
        {index: Chart, caption: 'Chart', icon: 'chart', url: '/chart_gallery/'},
        {index: Advanced, caption: 'Advanced', icon: 'code', url: '/advanced_gallery/'},
        {index: Examples, caption: 'Examples', icon: 'layers', url: '/examples_gallery/'},
    ];

    menubar(bar) {
        this.galleryFrames(bar);
        bar.menuline({id:'gallery-search-button', caption:'Search all galleries', icon:'search',
            action:"this.SET('.searchOpen', true)"});
        this.opensettings(bar);
    }

    center(pane) {
        super.center(pane);
        const choices = [];
        for (const [i, {code, caption}] of this.frames.entries()) {
            const {index} = this.constructor.galleries[i];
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
}
