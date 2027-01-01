/** The persistent command frame for the hosted galleries. */
import {Bag, IndexPage, Page} from '@gramlot/gramlot/page';
import {advancedCaption} from './guide.js';
export {Logic} from './workspace-logic.js';

export const GALLERIES = {
    tutorial_gallery: {title:'Tutorial', icon:'play'},
    gallery: {title:'Base', icon:'home'},
    chart_gallery: {title:'Chart', icon:'chart'},
    advanced_gallery: {title:advancedCaption, icon:'code'},
    asqueel_gallery: {title:'Asqueel', icon:'/gallery/gallery/asqueel.svg'},
};

export class GalleryWorkspace extends Page {
    static title = 'Gramlot galleries';
    static css = IndexPage.css;
    static initialGallery = 'tutorial_gallery';

    main(root) {
        const selected = this.constructor.initialGallery;
        const state = new Bag({active:selected, themeGroup:'gramlot-galleries', position:'auto', portrait:false, toolsReady:false});
        for (const key of Object.keys(GALLERIES)) state.setItem(`urls.${key}`, `/${key}/catalogue`);
        state.setItem('urls.documentation', 'https://gramlot.readthedocs.io/en/latest/');
        state.setItem(`opened.${selected}`, state.getItem(`urls.${selected}`));
        const frame = root.framePane({id:'gallery-workspace-frame', datapath:'galleryWorkspace', height:'100dvh'});
        frame.dataSetter({destination_path:'galleryWorkspace', value:state});
        frame.dataFormula({result_path:'.bottom', formula:"position === 'bottom' || (position === 'auto' && portrait)",
            position:'^.position', portrait:'^.portrait', _init:true});

        const region = frame.left;
        region.setAttr({
            id:'workspace-rail-region', class:'gramlot-index-rail-region',
            padding:"^.bottom:={} ? '3px' : 'calc(max(var(--gramlot-toolbar-thickness,42px), " +
                "calc(max(var(--gramlot-toolbar-control-size,36px), var(--gramlot-touch-target,0px), " +
                "var(--gramlot-field-height,0px)) + 6px)) + 3px) 3px 3px'",
            region:"^.bottom:={} ? 'bottom' : 'left'",
            width:"^.bottom:={} ? '100%' : '44px'",
            height:"^.bottom:={} ? '60px' : '100%'",
        });
        const rail = region.menu({id:'workspace-rail', class:'gramlot-index-rail', aria_label:'Application tools',
            presentation:'bar', orientation:"^.bottom:={} ? 'horizontal' : 'vertical'", labelPosition:'tooltip',
            icon_size:24, width:'100%', height:'100%'});
        this.command(rail, 'Navigation', 'navigation');
        for (const [key, {title, icon}] of Object.entries(GALLERIES)) {
            rail.menuline({id:`workspace-${key}`, caption:title, tooltip:title, labelPosition:"^.bottom:={} ? 'below' : 'tooltip'",
                width:"^.bottom:={} ? '56px' : '36px'", height:"^.bottom:={} ? '48px' : '36px'", icon,
                checked:`^.active:={} === '${key}'`, action:'switchGallery', parameters:{key}});
        }
        rail.spacer({flex:1});
        rail.menuline({id:'workspace-book', caption:'Documentation', tooltip:'Documentation', icon:'book',
            width:'36px', height:'36px', checked:"^.active:={} === 'documentation'",
            action:'switchGallery', parameters:{key:'documentation'}});
        this.command(rail, 'Inspector', 'inspector');
        this.command(rail, 'Settings', 'settings');
        const signedIn = this.requestIdentity != null;
        rail.menuline({id:'workspace-logout', caption:'Logout', width:"36px", icon:'logout', disabled:!signedIn,
            tooltip:signedIn ? 'Logout' : 'Logout · no active login', action:'workspaceLogout'});

        const stack = frame.center.stackContainer({selectedPage:'^.active', height:'100%', id:'gallery-workspace'});
        for (const [key, {title}] of Object.entries(GALLERIES)) {
            const pane = stack.contentPane({pageName:key, overflow:'hidden'});
            pane.iframe({id:`catalogue-${key}`, src:`^.opened.${key}`, title, width:'100%', height:'100%', display:'block', border:0});
        }
        const manual = stack.contentPane({pageName:'documentation', overflow:'hidden'});
        manual.iframe({id:'workspace-manual', src:'^.opened.documentation', title:'Gramlot documentation',
            width:'100%', height:'100%', display:'block', border:0});
        frame.center.div('^.error', {role:'alert', hidden:'^.error:={} == null', position:'absolute', bottom:'0', background:'var(--gramlot-surface)'});
        frame.dataController({func:'mountGalleryWorkspace', _onStart:true});
        frame.dataController({func:'catalogueReady', subscribe_galleryReady:true});
        frame.dataController({func:'switchLinkedGallery', subscribe_gallerySelection:true});
    }

    command(rail, caption, icon) {
        rail.menuline({id:`workspace-${icon}`, caption, width:"36px", icon:icon, disabled:'^.toolsReady:=!{}',
            action:'workspaceCommand', parameters:{topic:`gallery${caption}`}});
    }
}

/** Ordinary links also work outside the workspace and with a modifier key. */
export function galleryLink(parent, label, {current, target, href = `/${target}/`}) {
    parent.a(label, {href, target:'_top', connect_onclick:`
        if (event.button === 0 && !event.metaKey && !event.ctrlKey && !event.shiftKey && !event.altKey
            && document.referrer && [new URL('/${current}/catalogue', location.href).href,
                new URL('/${current}/catalogue/', location.href).href].includes(document.referrer)) {
            window.gramlot.publish({topic:'galleryLink', parent:true}, {key:'${target}'});
            event.preventDefault();
        }
    `});
}
