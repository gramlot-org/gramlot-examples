import {GalleryPage} from '@gramlot/gramlot-examples/gallery';

const families = {
    Documents: 'new document open folder save archive attachment bookmark book print',
    Editing: 'edit copy cut paste duplicate delete undo redo confirm cancel',
    Navigation: 'applications home navigation panel-top panel-bottom panel-right panel-left first previous next last expand collapse detach pin',
    'Data and views': 'database table tree chart columns layers list group filter search sort-ascending sort-descending',
    'Transfer and communication': 'import export upload download link chat send',
    'Playback and scale': 'play pause stop zoom-in zoom-out',
    Workspace: 'eye inspector settings palette refresh user lock unlock logout help info warning calendar clock code',
};
const barKey = name => name.toLowerCase().replaceAll(' ', '_');

export class Page extends GalleryPage {
    static title = 'Icons';
    main(root) {
        const tabs = root.tabContainer({datapath:'catalogue', height:'100dvh'});
        this.sharedIcon(tabs.contentPane({title:'Use an icon', pageName:'usage', padding:'12px'}));
        this.catalogue(tabs.contentPane({title:'Catalogue', pageName:'catalogue'}));
    }

    sharedIcon(pane) {
        const bar = pane.menu({presentation:'bar', aria_label:'Views', labelPosition:'tooltip',
            class:'gramlot-toolbar-graphite'});
        for (const [key, caption] of [['table', 'Table'], ['tree', 'Tree'], ['chart', 'Chart']]) {
            this.choice(bar, key, caption);
        }
        const form = pane.formlet({columns:1, max_width:'24rem'});
        form.horizontalSlider({lbl:'Icon size (px)', value:'^.size', min:12, max:40, step:1, live:true});
        form.colorpicker({lbl:'Stroke', value:'^.stroke'});
        form.horizontalSlider({lbl:'Opacity', value:'^.opacity', min:0, max:1, step:0.05, live:true});

        const preview = pane.contentPane({icon_size:'^.size', icon_color:'^.stroke', icon_opacity:'^.opacity'});
        preview.h3('Selected view', {icon:'^.selected'});
        preview.button('Use this view', {icon:'^.selected', action:"this.SET('.used', this.GET('.selected'))"});
        preview.p('^.used', {mask:'View in use: {}', role:'status'});
    }

    catalogue(pane) {
        const frame = pane.framePane({height:'100%'});
        const content = frame.center.contentPane({overflow:'auto', height:'100%', padding:'12px 16px'});
        const names = ['Responsive submenus', ...Object.keys(families)];
        this.settings(content, names);
        const canvas = content.contentPane({style:'^.zoom:zoom: {}%'});
        const preview = canvas.framePane({height:'max(39rem, 65dvh)', icon_color:'^.stroke', icon_opacity:'^.opacity'});
        for (const name of names) {
            const position = '^.bars.' + barKey(name) + '.position';
            const bar = preview.menu({
                presentation:'bar', region:position, aria_label:name,
                lbl:position + ":={} === 'center' ? '" + name + "' : ''",
                labelPosition:'^.labels', showTooltip:'^.hover', icon_size:'^.height:={} - 10',
                padding:'1px 4px', class:'gramlot-toolbar-graphite',
            });
            if (name === 'Responsive submenus') this.responsive(bar);
            else this.commands(bar, name);
        }
        const status = frame.bottom.menu({presentation:'bar', aria_label:'Selected icon'});
        const zoom = status.menuline({caption:'^.zoom:{}%', icon:'search', tooltip:'Zoom'}).menu();
        zoom.contentPane({padding:'0.5rem 2.5rem 0.5rem 0.5rem'}).verticalSlider({
            lbl:'Zoom (%)', value:'^.zoom', min:50, max:150, step:1, thin:true, showValue:true, autofocus:true, live:true,
        });
        status.menuline('-');
        status.menuline({group:true}).span('^.selected', {mask:'Selected icon: {}', role:'status'});
    }

    settings(pane, names) {
        const form = pane.formlet({columns:3, max_width:'60rem'});
        const choices = names.map(name => '.bars.' + barKey(name) + ':' + name).join(',');
        form.filteringSelect({lbl:'Toolbar', value:'^.editingBar', values:choices});
        form.contentPane({datapath:'^.editingBar'}).filteringSelect({
            lbl:'Position', value:'^.position', values:'center:Center,top:Top,bottom:Bottom,left:Left,right:Right',
        });
        form.radioButtonText({lbl:'Desktop height (px)', value:'^.height', values:'24,28,32,36,40', cols:5});
        form.radioButtonText({lbl:'Labels', value:'^.labels', values:'tooltip:Icons,below:Below', cols:2});
        form.checkbox({lbl:'Show names on hover', value:'^.hover'});
        form.colorpicker({lbl:'Icon stroke', value:'^.stroke'});
        form.horizontalSlider({lbl:'Icon and label opacity', value:'^.opacity', min:0, max:1, step:0.05, live:true});
        form.horizontalSlider({lbl:'Problems badge', value:'^.problems', min:0, max:99, step:1, live:true});
    }

    responsive(bar) {
        for (const [caption, icon, family, priority] of [
            ['Transfer', 'export', 'Transfer and communication', 10], ['Editing', 'edit', 'Editing', 20],
        ]) {
            const popup = bar.menuline({caption, icon:icon, expandInBar:priority}).menu();
            this.commands(popup, family);
        }
        this.choice(bar, 'open', 'Open');
        this.choice(bar, 'save', 'Save');
    }

    commands(bar, family) {
        for (const key of families[family].split(' ')) {
            if (family === 'Documents') {
                if (key === 'open') bar.menuline('-');
                if (key === 'save') bar.spacer({size:16});
                if (key === 'print') bar.spacer({flex:1});
            }
            if (key === 'warning') {
                this.choice(bar, key, 'Problems', {icon_color:'var(--gramlot-error)', badge:'^.problems'});
            } else if (key === 'new' || key === 'navigation') {
                const isNew = key === 'new';
                const popup = bar.menuline({caption:isNew ? 'New' : 'Navigate', icon:key}).menu();
                this.choice(popup, isNew ? 'document' : 'first', isNew ? 'New document' : 'First page');
                this.choice(popup, isNew ? 'folder' : 'last', isNew ? 'New folder' : 'Last page');
            } else {
                this.choice(bar, key, key);
            }
        }
    }

    choice(menu, key, caption, appearance = {}) {
        menu.menuline({caption, icon:key, ...appearance,
            checked:"^.selected:={} === '" + key + "'", action:"this.SET('.selected', '" + key + "')"});
    }
}
