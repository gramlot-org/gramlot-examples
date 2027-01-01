import {logo} from '../gallery/source-icons.js';
import {Bag} from '@gramlot/gramlot/page';
import {GalleryStart} from '../gallery/gallery-start.js';
import {Page as Database} from '../database_gallery/pages/index.js';
import {Page as Asqueel} from '../asqueel_gallery/pages/index.js';
import {Page as Base} from '../pages/index.js';
import {Page as Chart} from '../chart_gallery/pages/index.js';
import {Page as Advanced} from '../advanced_gallery/pages/index.js';
import {Page as Examples} from '../examples_gallery/pages/index.js';


function* searchChoices(branch, frame, path) {
    for (const item of branch.getNodes()) {
        if (item.value instanceof Bag) yield* searchChoices(item.value, frame, [...path, item.attr.title]);
        else {
            const trail = path.map(title => title === Advanced.title ? title : title + '::[en]');
            if (item.attr.variants) {
                for (const v of JSON.parse(item.attr.variants)) {
                    yield [v.title + '::[en]', {key:frame + '|' + v.url, code:v.key, tags:v.tags.join(' '),
                        description:item.attr.title + '::[en]', trail}];
                }
            } else yield [item.attr.title + '::[en]', {key:frame + '|' + item.attr.url, trail}];
        }
    }
}

export class Page extends GalleryStart {
    static js_requires = 'guide_labels_aux';
    static title = 'Gallery JavaScript';
    static galleries = [
        {index: Base, caption: 'Base', icon: 'home', url: '/gallery/'},
        {index: Chart, caption: 'Charts', icon: 'chart', url: '/chart_gallery/'},
        {index: Advanced, caption: Advanced.title, icon: 'code', url: '/advanced_gallery/'},
        {index: Examples, caption: 'Examples', icon: 'layers', url: '/examples_gallery/'},
    ];

    settings(options) {
        // Only the shared Appearance section is needed in the hosted gallery.
    }

    commandBar(frame) {
        const header = frame.top.header({datapath:this.constructor.datapath, display:'flex', align_items:'center',
            gap:'6px', padding:'1px 10px', min_width:0, class:'gramlot-index-header'});
        header.menu({id:'multiframe-menubar', presentation:'bar', aria_label:'Gallery',
            slots:'brand,sections,*,search,languageSelector,settings', icon_size:20, labelPosition:'tooltip'});
        const captions = new Bag();
        for (const {code, caption} of this.frames) captions.setItem(code, caption);
        header.dataSetter({destination_path:'.captions', value:captions});
        header.dataFormula({result_path:'.activeCaption', formula:'captions.getItem(active)',
            captions:'^.captions', active:'^.active', _init:true});
    }

    slot_brand(bar) {
        const header = bar.menuline({group:true, id:'gallery-brand'});
        header.img({src:logo, alt:'', width:'40px', height:'40px', max_block_size:'40px', flex_shrink:0});
        header.span(Page.title + ' –', {id:'gallery-title', class:'gallery-title', font_weight:700, white_space:'nowrap'});
    }

    slot_search(bar) {
        const header = bar.menuline({group:true, id:'gallery-search-group'});
        header.callbackSelect({id:'gallery-search', variant:'search', value:'^.searchChoice',
            callback:'searchGalleries', placeholder:'Search all galleries', aria_label:'Search all galleries',
            width:'var(--gallery-search-width, clamp(12rem, 32vw, 22rem))', style:'--gramlot-field-radius:var(--gramlot-comp-search-bar-container-shape)'});
    }

    menubar(bar) {
        // MultiFramePage on develop supplies a rail. Use its frame for the gallery toolbar.
        const rail = bar.value.parentNode.parentNode;
        rail.setAttr({hidden:true, width:'0px'});
        bar.setAttr({id:'gallery-unused-rail'});
        this.commandBar(bar.builder.wrapSource(rail.parentNode));
    }

    slot_sections(bar) {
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
    }

    _commonSettings(options) {
        // The section selector is the only way to switch galleries.
    }

    center(pane) {
        pane.dataController({func:'setupGalleryBars', _onStart:true, liveKeys:process.env.GRAMLOT_EDITORIAL_KEYS || process.env.GRAMLOT_LIVE_LESSONS || '',
            approvedOnly:Boolean(process.env.GRAMLOT_EDITORIAL_KEYS)});
        const stack = pane.stackContainer({node_label:'frames', height:'100%', selectedPage:'^.active'});
        const choices = new Bag();
        let count = 0;
        for (const [i, {code, caption}] of this.frames.entries()) {
            const panel = stack.contentPane({node_label:code, pageName:code, height:'100%', overflow:'hidden'});
            panel.iframe({id:`${this.constructor.shellId}-${code}-iframe`, src:`^.opened.${code}`,
                title:caption, width:'100%', height:'100%', display:'block', border:0, copy_paths:'_gramlot.settings'});
            const tree = this.searchTrees[i];
            if (!tree) continue;
            for (const [title, attributes] of searchChoices(tree, code, [caption])) {
                choices.setItem(`r${count++}`, title, attributes);
            }
            const child = pane.value.getNodeByAttr('id', `${this.constructor.shellId}-${code}-iframe`);
            child.setAttr({onStarted:`this.SET('.ready.${code}', true)`});
            pane.dataController({func:'openSearchResult', choice:'^.searchChoice', frame:code,
                ready:`^.ready.${code}`, target:child});
        }
        if (!count) return;
        pane.dataSetter({destination_path:'.searchIndex', value:choices});
    }
}
