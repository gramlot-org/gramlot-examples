import {IndexPage} from '@gramlot/gramlot/page';
import {INDEX, lessonUrl} from './lesson-url.js';

/** Catalogue navigation, including requests from a lesson link. */
export class GalleryIndexPage extends IndexPage {
    static sidebarTools = [];
    top = undefined;
    static indexUrl = lessonUrl(INDEX);
    static module_url = import.meta.url;
    static js_requires = "guide_labels,gallery_index_page";
    static css_requires = 'tree-inset';

    left(pane) {
        super.left(pane);
        const tools = pane.menu({presentation:'bar', slots:'languageSelector', aria_label:'Gallery tools',
            hidden:'^index.standalone:=!{}'});
        tools.menuline({id:'index-settings-button', tooltip:'Settings', icon:'settings',
            checked:'^.settingsOpen', action:'gramlot_index.indexToggleSettings'});
    }

    center(pane) {
        if (this.constructor.navigationSelection !== 'overview') return super.center(pane);
        pane.stackContainer({node_label:'tabs', height:'100%', selectedPage:'^.active'});
    }


    behavior(shell) {
        shell.value.getNode('frame.left.tree').setAttr({class:'tree-inset', searchAttributes:'tags'});
        if (this.constructor.navigationSelection === 'overview') {
            shell.dataController({func:'gramlot.gallery_index.mountGuide', _onStart:true,
                liveKeys:process.env.GRAMLOT_EDITORIAL_KEYS || process.env.GRAMLOT_LIVE_LESSONS || '',
            approvedOnly:Boolean(process.env.GRAMLOT_EDITORIAL_KEYS)});
        } else super.behavior(shell);
        shell.dataController({func: 'gramlot.gallery_index.closePhoneDrawer', active: '^.active', _onStart: true});
        shell.dataController({func: 'gramlot.gallery_index.openLesson', subscribe_galleryOpen: true,
            navigation: '=.navigation', tree: shell.value.getNode('frame.left.tree')});
    }
}
