import {GalleryPage} from '@gramlot/gramlot-examples/gallery';

export class Page extends GalleryPage {
    static devices = ['desktop', 'tablet', 'phone'];

    main(root) {
        const tabs = root.tabContainer({height: "min(38rem, 70vh)", tabMode: "underline"});
        this.commands(tabs.contentPane({title: "Actions and timing", pageName: "commands", datapath: "commands", padding: "12px", class: "example-page stack"}));
        this.toggle(tabs.contentPane({title: "Toggle", pageName: "toggle", datapath: "toggle", padding: "12px", class: "example-page stack"}));
        this.dropdown(tabs.contentPane({title: "Dropdown", pageName: "dropdown", datapath: "export", padding: "12px", class: "example-page stack"}));
    }

    commands(page) {
        const actions = page.formlet({columns: 2, max_width: '32rem'});
        actions.button('Add one', {
            id: 'command-add', icon: 'new', disabled: '^.paused',
            action: "this.SET('.total', this.GET('.total') + 1)",
        });
        actions.toggleButton('Pause counting', {id: 'command-pause', value: '^.paused'});

        const choices = actions.dropDownButton('Add five', {
            id: 'command-more', disabled: '^.paused',
            action: "this.SET('.total', this.GET('.total') + 5)",
        });
        const menu = choices.menu();
        menu.menuline({
            id: 'command-ten', caption: 'Add ten', code: 'ten', action: "this.SET('.total', this.GET('.total') + 10)",
        });
        actions.div('^.total', {lbl: 'Total', id: 'command-total'});

        actions.button('Confirm action', {
            id: 'command-confirm', icon: 'confirm', ask: 'Run this command?',
            action: "this.SET('.result', 'Confirmed')",
        });
        actions.button('Delayed command', {
            id: 'command-delay', _delay: 300, action: "this.SET('.result', 'Delayed: ' + _counter)",
        });
        actions.html_button('Plain HTML', {
            type: 'button', id: 'command-native', width: 'fit-content',
            connect_onclick: "this.SET('.result', 'Explicit HTML event')",
        });
        page.p('^.result', {id: 'command-result'});
    }

    toggle(main_content) {
        const fields=main_content.formlet({columns:1,max_width:'26rem',lbl_position:'L'});
        fields.toggleButton('Enabled',{default: false, id:'toggle-command',value:'^.enabled',readonly:'^.readonly',disabled:'^.disabled',action:"this.SET('.result', this.GET('.enabled') ? 'Enabled' : 'Disabled')"});
        fields.checkbox({value:'^.enabled',lbl:'Same Data',id:'toggle-checkbox'});
        fields.checkbox({default: false, value:'^.readonly',lbl:'Read only'});
        fields.checkbox({default: false, value:'^.disabled',lbl:'Disabled'});
        main_content.p('^.result',{id:'toggle-result'});
    }

    dropdown(main_content) {
        const actions=main_content.div({class:'card stack',max_width:'26rem'});
        const dropdown=actions.dropDownButton('Export',{id:'export-command',icon:'download',persist:true,action:"this.SET('.result', 'Default export')"});
        const menu=dropdown.menu();
        menu.menuline({caption:'Export CSV',code:'csv',id:'export-csv',action:"this.SET('.result', 'CSV export')"});
        menu.menuline({caption:'Export PDF',code:'pdf',id:'export-pdf',action:"this.SET('.result', 'PDF export')"});
        menu.menuline('-');
        menu.menuline({caption:'Unavailable',code:'unavailable',disabled:true,action:"this.SET('.result', 'Unavailable')"});
        main_content.p('^.result',{id:'dropdown-result'});
    }
}
