import {Page as BasePage} from '@gramlot/gramlot/page';
export class Page extends BasePage {

    main(root) {

        const main_content = root.main({padding: "20px", max_width: "900px", margin: "auto"});
        main_content.button("Open floating editor", {action: "this.SET('editor.open', true)", id: "open-editor"});
        main_content.textbox({lbl:"Background note", value:"^editor.background", live:true, id:"background-note"});
        main_content.p("^editor.background", {role: "status", id: "background-result"});
        this.saved_document(main_content);
        const window = root.floatingPane({title: "Floating document editor", open: "^editor.open", beforeClose: "discardOnClose", form: true, datapath: "editor.draft", movable: true, resizable: true, collapsible: true, collapsed: "^editor.collapsed", maximizable: true, maximized: "^editor.maximized", width: "620px", height: "380px", id: "editor-window"});
        const frame = window.frame;
        this.side_tools(frame);
        this.top_toolbar(frame);
        this.draft_fields(frame);
        this.footer(frame);

    }

    saved_document(main_content) {
        const summary = main_content.section({margin_top: "20px", padding: "16px", border: "1px solid var(--gramlot-border-control)", border_radius: "8px"});
        summary.h2("Saved document");
        summary.h3("^editor.saved.title", {id: "saved-title"});
        summary.p("^editor.saved.author", {id: "saved-author"});
        summary.p("^editor.saved.notes", {id: "saved-notes", white_space: "pre-wrap"});
        main_content.p("^editor.notice", {role: "status", id: "editor-result"});
    }

    side_tools(frame) {
        frame.left.setAttr({width:'44px', background:'var(--gramlot-surface-subtle)', border_right:'1px solid var(--gramlot-border)'});
        const tools = frame.left.menu({presentation:'bar', orientation:'vertical', labelPosition:'tooltip', icon_size:20});
        tools.menuline('documenti:toggleDetails', {caption:'Details', checked:'^editor.details'});
        tools.menuline('documenti:undo', {caption:'Reset draft', parameters:{close:false}});
        tools.spacer({flex:1});
        tools.menuline('documenti:save');
    }

    top_toolbar(frame) {
        const toolbar = frame.top.menu({presentation: "bar", padding: "2px 6px", icon_size: 18, background: "var(--gramlot-surface-subtle)", border_bottom: "1px solid var(--gramlot-border-control)", id: "editor-toolbar"});
        this.draft_commands(toolbar);
        toolbar.spacer({flex: 1});
        const commands = toolbar.menuline({caption: "Document"}).menu();
        this.draft_commands(commands);
    }

    draft_commands(menu) {
        menu.menuline("documenti:undo", {caption: "Reset draft", parameters: {close: false}});
        menu.menuline("documenti:toggleDetails", {caption: "Details", checked: "^editor.details"});
    }

    draft_fields(frame) {
        const center = frame.center.contentPane({frameTarget: true, node_label: "document_editor", padding: "var(--gramlot-space-4)", overflow: "auto", selfsubscribe_save: "save", selfsubscribe_undo: "undo", selfsubscribe_toggleDetails: "toggleDetails"});
        const fields = center.formlet({columns:1});
        fields.textbox({lbl:"Title (required)", value:"^.title", validate_notnull:true,
            validate_regex:"\\S", validate_regex_error:"Enter a title.", id:"editor-title"});
        fields.textBoxArea({lbl:"Notes", value:"^.notes", rows:4, id:"editor-notes"});
        fields.textbox({lbl:"Author", value:"^.author", hidden:"^editor.details:=!{}", id:"editor-author"});
    }

    footer(frame) {
        const footer = frame.bottom.menu({presentation: "bar", padding: "2px 8px", icon_size: 18, background: "var(--gramlot-surface-subtle)", border_top: "1px solid var(--gramlot-border-control)", id: "editor-footer"});
        footer.spacer({flex: 1});
        const actions = footer.menuline({group: true});
        actions.menuline("documenti:undo", {caption: "Cancel", parameters: {close: true}, id: "editor-cancel"});
        actions.menuline("documenti:save", {caption: "Save", id: "editor-save"});
    }

}

/** Page-local editing behavior; all state is in Data and commands target the frame center. */
export class Logic {
    async save(node) {
        const form = node.formState;
        if (!await form.validate() || !form.accept()) return;
        node.SET('editor.saved', form.data.deepcopy());
        node.SET('editor.notice', 'Saved in page Data.');
        node.SET('editor.open', false);
    }
    undo(node, message) {
        node.formState.restore();
        node.SET('editor.notice', 'Draft restored to the saved document.');
        if (message.parameters.close) node.SET('editor.open', false);
    }
    toggleDetails(node) {
        node.SET('editor.details', !node.GET('editor.details'));
    }
    discardOnClose(node) {
        node.formState.restore();
        node.SET('editor.notice', 'Draft discarded.');
        return true;
    }
}
