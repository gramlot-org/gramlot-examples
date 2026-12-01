/** Gallery content on Gramlot's reusable index page. */
import {moduleBag, registeredModules} from './modules.js';
import {Bag} from '@gramlot/gramlot';
import {IndexPage} from '@gramlot/gramlot/page';
import {guidedDemo} from './guided-demo.js';
import {renderLessonCode} from './lesson-code.js';
import {featureIndex} from './features.js';

export class GalleryPage extends IndexPage {
    static galleryModules = [];
    static title = 'Gramlot examples';
    static codeLanguage = 'JavaScript';
    static serverlessDownloadUrl = null;
    static installable = true;
    static appIcon = '/assets/branding/app-icon.png';
    static workspaceGallery = null;
    static themeGroup = 'gramlot-galleries';
    static shellId = 'gallery';
    static settingsId = 'index';
    static datapath = 'galleryIndex';
    static introductionUrl = 'pages/00-index';
    static css = [...IndexPage.css, '/gallery/gallery.css'];
    /** Declared lesson filters offered by the navigation menu; a host with none shows no menu. */
    static get filters() { return []; }
    static get groups() {
        return this.families.map(group => ({key: group.key, title: group.title, group:group.group, folder:group.folder,
            children: group.examples.map(item => ({key: item.key, title: item.title, url: item.frameUrl, folder:item.folder}))}));
    }
    static get navigation() {
        const navigation = new Bag();
        for (const family of this.groups) navigation.setItem(family.key, null, {title:family.title, key:family.key, category:true, directory:family.key});
        return this.rootNavigation(navigation);
    }
    static rootNavigation(navigation) {
        for (const section of navigation.getNodes()) {
            if (section.attr.category) section.setAttr({labelClass:'gallery-section-title'});
        }
        navigation.setItem('features', null, {title:'Features', key:'features', category:false});
        return navigation;
    }
    commandBar(frame) {
        if (!this.constructor.workspaceGallery) super.commandBar(frame);
    }
    toolbar(rail) {
        super.toolbar(rail);
        rail.menuline({caption:'Inspector', tooltip:'Inspector — explore the current page’s Source and Data',
            icon:'inspector', checked:false, disabled:true, id:'gallery-inspector',
            width:'36px', height:'36px'});
    }

    left(pane) {
        pane.setAttr({id:'index-sidebar', class:'index-sidebar', nodeId:'galleryNavigation'});
        const header=pane.header({class:'gallery-navigation-header'});
        const filters=this.constructor.workspaceGallery ? [] : this.constructor.filters;
        if(filters.length>1) {
            const show=header.div({class:'gallery-navigation-filter'});
            show.html_label('Show', {for:'gallery-filter'});
            const choice=show.select({value:'^galleryIndex.filter', id:'gallery-filter',
                title:'Show the lessons that need this environment'});
            for(const rule of filters) choice.option(rule.label, {value:rule.label});
        }
        const field = header.div({class:'gallery-search-field', role:'search'});
        field.span({class:'gallery-search-icon',aria_hidden:'true'});
        field.input({type:'search',value:'^galleryIndex.search',default:'',live:true,placeholder:'Search examples',aria_label:'Search examples'});
        field.html_button({type:'button',class:'gallery-search-clear',aria_label:'Clear search',title:'Clear search',hidden:"^galleryIndex.search:={} === ''",connect_onclick:"this.SET('galleryIndex.search', '')"});
        super.left(pane);
        pane.setAttr({drawer_minimize:true, drawer_label:'', drawer_display:'none'});
        const treeClass = this.constructor.workspaceGallery === 'gallery' ? 'gallery-navigation-tree base-navigation-tree' : 'gallery-navigation-tree';
        pane.value.getNode('tree').setAttr({id:'gallery-navigation-tree', class:treeClass, autoCollapse:'^.autoCollapse', hideValues:true, searchText:'^galleryIndex.search', searchEager:true, searchAttributes:'description,tags,component'});

    }
    center(pane) {
        pane.setAttr({id:'gallery-center', overflow:'hidden'});
        super.center(pane);
        pane.value.getNode('tabs').setAttr({id:'index-pages', class:'index-main', hidden:true});
        pane.div({id:'gallery-single',height:'100%',hidden:true});
        const intro = pane.div({id:'gallery-introduction',height:'100%'});
        if (this.constructor.workspaceGallery === 'gallery') this.introduction(intro);
        else intro.iframe({src:this.constructor.introductionUrl,title:'Example gallery',width:'100%',height:'100%',border:0});
        featureIndex(pane, Object.fromEntries(this.constructor.groups.flatMap(group => group.children.map(item => [item.key, {...item, family:group.key,
            group:group.group, lessonPath:group.folder && item.folder ? `${group.folder}/${item.folder}` : undefined}]))), this.constructor.workspaceGallery ?? 'gallery');
    }
    top(pane) { pane.setAttr({height:'var(--gallery-toolbar-size,42px)'}); this.header(pane); }
    navigation_section({directory}) {
        const family = directory;
        const group = this.constructor.groups.find(item => item.key === family);
        if (!group) throw new Error(`Unknown gallery section: ${family}`);
        const children = new Bag();
        for (const item of group.children) children.setItem(item.key, null,
            {title: item.title, key: item.key, url: item.url, category: false});
        return children;
    }
    introduction(intro) {
        const welcome = intro.main({class:'gallery-welcome'});
        welcome.img({src:this.constructor.logoUrl, alt:'Gramlot', class:'gallery-welcome-logo'});
        welcome.h1('Base component reference');
        welcome.p('Look up the control or layout you need. To build your first customer page step by step, choose Tutorial in the sidebar.');
        welcome.p('Open Navigation to search. In each lesson, try the Example, read the Explanation or compare the available implementations in Code.');
        if (this.constructor.remoteEdit) welcome.p('Remote editing is enabled. In Code, edit the JavaScript source and save to try the updated example.');
    }
    groupPanel(pane, group) { pane.div(group.readme, {id: `readme-${group.key}`}); }
    settings(pane) {
        const settings = pane.div({class:'gallery-settings-content'});
        const fields = super.settings(settings);
        fields.filteringSelect({validate_notnull:true, lbl:'Toolbar', id:'gallery-toolbar-position',
            value:'^galleryIndex.toolbarPosition', default:'auto', values:'auto:Automatic,left:Left,bottom:Bottom'});
        fields.filteringSelect({validate_notnull:true, lbl:'Label position', id:'gallery-label-position', value:'^galleryIndex.labelPosition',
            values:'example:As in the example,TL:Top left,TC:Top center,TR:Top right,L:Left,R:Right,BL:Bottom left,BC:Bottom center,BR:Bottom right'});
        fields.checkbox({lbl:'Pages',label:'Multipage',id:'gallery-multipage',value:'^galleryIndex.multipage'});
        fields.checkbox({lbl:'Lessons', label:'Keep view between examples', id:'gallery-keep-view', value:'^galleryIndex.keepLessonView'});
        fields.checkbox({lbl:'Navigation', label:'Auto-collapse branches', id:'gallery-auto-collapse', value:'^galleryIndex.autoCollapse'});
        fields.checkbox({lbl:'Navigation', label:'Keyboard shortcuts', id:'keyboard-navigation', value:'^galleryIndex.keyboard'});
        settings.p('With Multipage off, examples share one iframe. Switching examples discards their unsaved state.');
        settings.p('Changes apply immediately. Colors do not change density; label position affects the example fields.');
        settings.p('Automatic uses the bottom in narrow, portrait windows and the left otherwise. Choose Left or Bottom to compare.');
        if (this.constructor.galleryModules.length) {
            fields.checkbox({lbl:'Examples',label:'Show mobile examples',id:'gallery-show-mobile',value:'^galleryIndex.showMobileExamples'});
            settings.p('Mobile examples appear automatically on phones, tablets and in the native app. Enable this option to explore them on desktop; native device features still require the app.');
        }
        if (this.constructor.installable) {
            const app = settings.details({class:'index-install'});
            app.summary('Install app');
            app.html_button('Install', {type:'button', id:'index-install-button', hidden:true});
            app.p('', {id:'index-install-status', role:'status'});
            app.p('Chrome: use Install page as app in the browser menu. Safari on macOS Sonoma or later: File > Add to Dock.');
            app.p('Use HTTPS or localhost. For a static export, serve the directory; direct file opening is not installable. Keep the server running for hosted pages.');
        }
        return fields;
    }
    header(shell) {
        const header = super.header(shell);
        header.setAttr({class:'gramlot-index-header gallery-toolbar'});
        header.span('', {id: 'gallery-load-status', role: 'status', aria_live: 'polite'});
    }
    behavior(shell) {
        shell.setAttr({height:'100%'});
        shell.setAttr({class:'frame-page index-shell gallery-containers'});
        shell.value.getNode('frame').setAttr({id:'gallery-regions', nodeId:'galleryRegions'});
        shell.section({id: 'gallery-inspector-panel', aria_label: 'Inspector'});
        if (this.constructor.galleryModules.length) shell.dataSetter({destination_path:'galleryIndex.modules',value:moduleBag(this.constructor.galleryModules)});
        const declared = this.constructor.workspaceGallery ? [] : this.constructor.filters;
        if (declared.length) {
            const filters = new Bag();
            declared.forEach((rule, position) => filters.setItem(`f${position}`, null, {label:rule.label}));
            shell.dataSetter({destination_path:'galleryIndex.filters', value:filters});
            shell.dataSetter({destination_path:'galleryIndex.filter', value:declared[0].label});
        }
        shell.dataController({func:'galleryInitialize', _onBuilt:true});
        shell.dataController({func:'galleryMount', _onStart:true});
        if (this.constructor.workspaceGallery) {
            shell.dataController({script:"this.SET('.navigationOpen', !this.GET('.navigationOpen'))", subscribe_galleryNavigation:true});
            shell.dataController({script:"this.SET('.settingsOpen', !this.GET('.settingsOpen'))", subscribe_gallerySettings:true});
            shell.dataController({func:'announceCatalogue', _onStart:true, key:this.constructor.workspaceGallery, position:'^.toolbarPosition'});
            shell.dataController({func:'selectLinkedGallery', subscribe_galleryLink:true});
        }
    }

    galleryItem(key) {
        for (const family of this.constructor.families) {
            if (family.key === key) return family;
            for (const example of family.examples) if (example.key === key) return example;
        }
        throw new Error(`Unknown gallery entry: ${key}`);
    }
    lesson(root, {key, view = 'example'}) {
        const item = this.galleryItem(key);
        if (view === 'code' && !item.examples) this.codePanel(root, item);
        else if (view === 'description' && !item.examples) root.div(item.readme, {id: `readme-${key}`});
        else if (view === 'example') {
            if (item.examples) this.groupPanel(root, item);
            else this.examplePanel(root, item);
        } else throw new Error(`Unknown gallery view: ${key}/${view}`);
    }
    panel(pane, node) {
        if (node.attr.module) {
            const module = registeredModules(this.constructor.galleryModules).find(m=>m.id===node.attr.module);
            const entry = module?.entries.find(e=>e.id===node.attr.moduleEntry);
            if (!entry || entry.url!==node.attr.url) throw new Error('Unknown module entry');
        }
        const key = node.attr.key;
        if (Object.hasOwn(node.attr,'markdown')) pane.div(node.attr.markdown,{class:'gallery-directory-markdown',padding:'24px'});
        else if (node.attr.category || key == null) pane.iframe({src:node.attr.url, title:node.attr.title ?? node.label,
            width:'100%', height:'100%', border:0});
        else this.examplePanel(pane, this.galleryItem(key));
    }
    single_panel(root) { this.examplePanel(root, {key:'single',title:'',description:''}, true); }
    examplePanel(parent, example, shared=false) {
        const key = example.key;
        if (example.presentation === 'tool') {
            parent.iframe({title:example.title, name:`example-${key}`, id:`frame-${key}`, width:'100%', height:'100%', border:0, class:'gallery-tool'});
            return;
        }
        const panel = parent.div({class: 'gallery-panel-layout'});
        const header = panel.header({class: 'gallery-explanation'});
        header.h2(example.title);
        header.p('In this example: ' + example.description);
        const preview = panel.tabContainer({class: 'gallery-preview', id: `preview-${key}`,
            tabMode: 'underline', height: '100%', min_height: 0,
            selectedPage: `^galleryIndex.lessonViews.${key}`,
            ...((key === 'l04' || shared) ? {nodeId: 'galleryGuidePreview'} : {})});
        let stage = preview.contentPane({title: 'Example', pageName: 'example', detachable: true,
            class: 'gallery-preview-stage', id: `preview-stage-${key}`});
        if (key === 'l04' || shared) {
            const layout = stage.borderContainer({height: '100%', id: 'gallery-guide-layout'});
            stage = layout.contentPane({region: 'center', overflow: 'hidden'});
            guidedDemo(layout);
        }
        stage.iframe({title: `${example.title} preview`, name: `example-${key}`, id: `frame-${key}`});
        preview.contentPane({title: 'Explanation', pageName: 'explanation', detachable: true, class: 'gallery-lesson', overflow: 'auto', id: `description-${key}`})
            .p('Loading explanation…', {role: 'status'});
        preview.contentPane({title:'Code', pageName:'code', detachable:true, class:'gallery-codepane', id:`codepane-${key}`})
            .tabContainer({id:`code-tabs-${key}`, class:'gallery-source-tabs', height:'100%', tabMode:'underline'})
            .contentPane({title:'Code'}).p('Loading code…', {role:'status'});
    }
    codePanel(parent, example) {
        renderLessonCode(parent, example, this.constructor.codeLanguage);
    }
}

GalleryPage.registerSource('lesson');

GalleryPage.registerEndpoint('navigation_section');

GalleryPage.registerSource('single_panel');
