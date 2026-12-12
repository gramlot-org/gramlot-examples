import {Page as BasePage} from '@gramlot/gramlot/page';
export class Page extends BasePage {
    main(root) {
        const main_content = root.main({datapath:'htmlToolbar',padding:'24px',class:'example-page stack'});
        main_content.checkbox({default:false,value:'^.readonly',label:'Read only'});
        const editor = main_content.htmlEditor({value:'^.letter',readonly:'^.readonly',height:'360px',canvas_id:'letter-editor'});
        const footer = editor.bottom.menu({presentation:'bar',aria_label:'Letter tools'});
        footer.menuline('htmlEditor:find',{id:'letter-find'});
        footer.menuline('htmlEditor:selectall',{id:'letter-selectall'});
        main_content.h3('Own toolbar');
        const notes = main_content.htmlEditor({value:'^.notes',toolbar:false,height:'180px',canvas_id:'notes-editor'});
        const bar = notes.top.menu({presentation:'bar',aria_label:'Notes toolbar',labelPosition:'tooltip'});
        bar.menuline('htmlEditor:bold',{id:'notes-bold'});
        bar.menuline('htmlEditor:italic',{id:'notes-italic'});
        bar.menuline('htmlEditor:ul',{id:'notes-ul'});
        main_content.h3('Live HTML in Data');main_content.pre('^.letter',{white_space:'pre-wrap',id:'live-letter'});
    }
}
