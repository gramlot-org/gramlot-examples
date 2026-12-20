import {gallerySettings} from '../gallery/settings.js';
import {existsSync, readFileSync} from 'node:fs';
import {Bag} from '@gramlot/gramlot/page';
import {GalleryStart} from '../gallery/gallery-start.js';
import {Page as Database} from '../database_gallery/pages/index.js';
import {Page as Asqueel} from '../asqueel_gallery/pages/index.js';
import {Page as Base} from '../pages/index.js';
import {Page as Chart} from '../chart_gallery/pages/index.js';
import {Page as Advanced} from '../advanced_gallery/pages/index.js';
import {Page as Examples} from '../examples_gallery/pages/index.js';

const icon = new URL(import.meta.resolve('@gramlot/gramlot/assets/branding/svg/gramlot-mark-primary.svg'));
// Optical weight for the small toolbar rendering only, in the mark's own units.
const markStyle = '<style>g[fill]{stroke-width:28;stroke-linejoin:round}g[fill="#456BC4"]{stroke:#456BC4}g[fill="#FFC400"]{stroke:#FFC400}</style>';
const logo = 'data:image/svg+xml;base64,' + Buffer.from(readFileSync(icon, 'utf8').replace('</svg>', markStyle + '</svg>')).toString('base64');

function* searchChoices(branch, frame, path) {
    for (const item of branch.getNodes()) {
        if (item.value instanceof Bag) yield* searchChoices(item.value, frame, [...path, item.attr.title]);
        else if (item.attr.variants) {
            for (const v of JSON.parse(item.attr.variants)) {
                yield [`${frame}|${v.url}`, `${v.title} · ${v.key} · ${item.attr.title} · ${path.join(' › ')}`];
            }
        } else yield [`${frame}|${item.attr.url}`, `${item.attr.title}  ·  ${path.join(' › ')}`];
    }
}

const revision = new URL('../gallery/dist/revision.json', import.meta.url);
const version = existsSync(revision) ? JSON.parse(readFileSync(revision)).label : 'unversioned';

export class Page extends GalleryStart {
    static title = 'Gramlot Gallery · JavaScript · ' + version;
    static galleries = [
        {index: Base, caption: 'Base', icon: 'home', url: '/gallery/'},
        {index: Chart, caption: 'Charts', icon: 'chart', url: '/chart_gallery/'},
        {index: Advanced, caption: 'Advanced', icon: 'code', url: '/advanced_gallery/'},
        {index: Examples, caption: 'Examples', icon: 'layers', url: '/examples_gallery/'},
    ];

    settings(options) {
        const fields = gallerySettings(options);
        fields.horizontalSlider({id:'gallery-softness', lbl:'Background', value:'^.softness',
            min:0, max:100, step:1, live:true, thin:true, showValue:true, width:'100%'});
        fields.horizontalSlider({id:'gallery-tree-inset', lbl:'Tree inset (px)', value:'^.treeInset',
            min:0, max:4, step:1, live:true, thin:true, showValue:true, width:'100%'});
        fields.dataController({func:'changeTreeInset', width:'^.treeInset'});
        fields.dataController({func:'setupSoftness', _onStart:true});
        fields.dataController({func:'changeSoftness', level:'^.softness'});
        return fields;
    }

    commandBar(frame) {
        const header = frame.top.header({datapath:this.constructor.datapath, display:'flex', align_items:'center',
            gap:'6px', padding:'1px 10px', min_width:0, class:'gramlot-index-header'});
        header.img({src:logo, alt:'', width:'40px', height:'40px', max_block_size:'40px', flex_shrink:0});
        header.span(Page.title, {title:Page.title, class:'gallery-title', flex:1, min_width:0, font_weight:700,
            white_space:'nowrap', overflow:'hidden', text_overflow:'ellipsis'});
        header.span(version.split(' · ')[0], {title:Page.title, class:'gallery-branch', flex:1,
            min_width:0, font_weight:700, overflow_wrap:'anywhere'});
        this.galleryMenu(header.menu({id:'multiframe-menubar', presentation:'bar', labelPosition:'tooltip',
            icon_size:20, width:'max-content', flex:'0 0 auto', aria_label:this._texts().tools}));
        const captions = new Bag();
        for (const {code, caption} of this.frames) captions.setItem(code, caption);
        header.dataSetter({destination_path:'.captions', value:captions});
        header.dataFormula({result_path:'.activeCaption', formula:'captions.getItem(active)',
            captions:'^.captions', active:'^.active', _init:true});
    }

    menubar(bar) {
        // MultiFramePage on develop supplies a rail. Use its frame for the gallery toolbar.
        const rail = bar.value.parentNode.parentNode;
        rail.setAttr({hidden:true, width:'0px'});
        bar.setAttr({id:'gallery-unused-rail'});
        this.commandBar(bar.builder.wrapSource(rail.parentNode));
    }

    galleryMenu(bar) {
        const sections = bar.menuline({id:'gallery-sections', caption:'^.activeCaption'}).menu();
        const hosted = this.application ? this.application.galleryNavigation : new Map();
        const galleries = [...this.constructor.galleries];
        if (hosted.get('database_gallery')?.getNodes().length) {
            galleries.splice(1, 0, {index: Database, caption:'Database', icon:'database', url:'/database_gallery/'});
        }
        if (hosted.get('asqueel_gallery')?.getNodes().length) {
            galleries.push({index: Asqueel, caption: 'Asqueel', icon: 'database', url: '/asqueel_gallery/'});
        }
        this.searchTrees = [];
        for (const {index, caption, icon, url} of galleries) {
            this.openframe(sections, {caption, icon, url});
            this.searchTrees.push(hosted.get(url.slice(1, -1)) ?? index.navigation);
        }
        if (this.application?.showMobile) {
            this.openframe(sections, {caption:'Mobile application', icon:'home', url:'/mobile-application/'});
            this.searchTrees.push(null);
        }
        bar.menuline({id:'gallery-search-button', caption:'Search all galleries', icon:'search',
            action:"this.SET('.searchOpen', true)"});
        this.opensettings(bar);
    }

    center(pane) {
        super.center(pane);
        const choices = new Bag();
        let count = 0;
        for (const [i, {code, caption}] of this.frames.entries()) {
            const tree = this.searchTrees[i];
            if (!tree) continue;
            for (const [key, label] of searchChoices(tree, code, [caption])) {
                choices.setItem(`r${count++}`, label, {key});
            }
            const child = pane.value.getNodeByAttr('id', `${this.constructor.shellId}-${code}-iframe`);
            child.setAttr({onStarted:`this.SET('.ready.${code}', true)`});
            pane.dataController({func:'openSearchResult', choice:'^.searchChoice', frame:code,
                ready:`^.ready.${code}`, target:child});
        }
        if (!count) return;
        pane.dataSetter({destination_path:'.searchIndex', value:choices});
        const dialog = pane.dialog({nodeId:'gallerySearch', title:'Search all galleries', open:'^.searchOpen',
            width:'min(calc(var(--gramlot-search-width) + 26px), 92vw)', height:'110px'});
        const field = dialog.frame.center.formlet({columns:1, padding:'12px'}).callbackSelect({
            id:'gallery-search', variant:'search', value:'^.searchChoice', callback:'searchGalleries',
            placeholder:'Search by title or path', aria_label:'Search by title or path'});
        pane.dataController({func:'focusSearch', subscribe_gallerySearch_opened:true, field});
    }
}
