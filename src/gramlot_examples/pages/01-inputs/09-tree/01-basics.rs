use gramlot_rust_server::{
    kw,
    recipe::{El, Pane},
};

pub fn main() -> Vec<El> {
    let mut page = Vec::new();
    let mut tabs = page.tabContainer(kw! {height: "min(38rem, 70vh)", tabMode: "underline"});

    // Navigation
    {
        let mut main_content = tabs.contentPane(kw! {title: "Navigation", pageName: "navigation", datapath: "treeDemo", padding: "12px", class: "example-page stack"});
        main_content.checkbox(kw! {
            value: "^.hideValues", lbl: "Hide scalar values", id: "tree-hide-values",
            default: false,
        });
        main_content.tree(kw! {
            storepath: ".nodes", hideValues: "^.hideValues", labelAttribute: "caption",
            selectedPath: "^.selection", id: "example-tree", class: "example-bag-tree",
        });
        main_content.code(kw! { lbl: "Selected path", id: "tree-selected-path" }).set_text("^.selection");
        let mut actions = main_content.formlet(kw! { columns: 3, col_min_width: "8rem" });
        actions
            .button(
                kw! { id: "tree-select-notes", action: "this.SET('.selection', 'documents.notes')" },
            )
            .set_text("Select notes");
        actions
            .button(kw! {
                id: "tree-add", action: "this.SET('.nodes.documents.new_document', 'New text')",
            })
            .set_text("Add document");
        actions
            .button(kw! {
                id: "tree-rename",
                action: "this.SET('.nodes.documents.notes?caption', 'Meeting notes')",
            })
            .set_text("Rename notes");
    }

    // Row styles
    {
        let mut main_content = tabs.contentPane(kw! {title: "Row styles", pageName: "styles", datapath: "treeStyle", padding: "12px", class: "example-page stack"});
        main_content.tree(kw! {
            storepath: ".nodes", labelAttribute: "caption", hideValues: true,
            selectedPath: "^.selection", selectedLabelClass: "caption-selected",
            id: "styled-tree", class: "styled-tree",
        });
        main_content.code(kw! { lbl: "Selected path", id: "styled-selection" }).set_text("^.selection");
        main_content
            .button(kw! {
                id: "styled-rename",
                action: "this.SET('.nodes.documents.notes?caption', 'Updated notes')",
            })
            .set_text("Rename notes");
    }

    // Labels and icons
    {
        let mut main_content = tabs.contentPane(kw! {title: "Labels and icons", pageName: "labels", datapath: "treeLabels", padding: "12px", class: "example-page stack"});
        main_content.h2(kw! {}).set_text("labelCb: computed text");
        main_content.tree(kw! {
            storepath: ".nodes", hideValues: true, labelCb: "plainCaption",
            id: "text-callback-tree", class: "callback-tree",
        });
        main_content
            .h2(kw! {})
            .set_text("getLabel: explicit text or HTML");
        main_content.tree(kw! {
            storepath: ".nodes", hideValues: true, labelAttribute: "caption",
            getLabel: "richCaption", getIconClass: "rowIcon", getLabelClass: "rowClass",
            selectedLabelClass: "selected-caption", selectedPath: "^.selection",
            id: "rich-callback-tree", class: "callback-tree",
        });
        main_content
            .button(kw! {
                id: "toggle-rich",
                action: "this.SET('.nodes.documents?rich', !this.GET('.nodes.documents?rich'))",
            })
            .set_text("Toggle rich Documents");
        main_content.code(kw! { lbl: "Selected path", id: "callback-selection" }).set_text("^.selection");
    }

    // Drag and drop
    {
        let mut main_content = tabs.contentPane(kw! {title: "Drag and drop", pageName: "drag", datapath: "treeDrag", padding: "12px", class: "example-page stack"});
        let mut columns = main_content.formlet(kw! { columns: 2, col_min_width: "13rem" });
        let mut origin = columns.contentPane(kw! {});
        origin.h2(kw! {}).set_text("Documents");
        origin.tree(kw! {
            storepath: ".documents", hideValues: true, labelAttribute: "caption",
            draggable: true, dragTags: "document", effectAllowed: "copy",
            onDrag: "prepareDocument", onDragEnd: "dragFinished", id: "drag-documents",
        });
        let mut target = columns.contentPane(kw! {});
        target.h2(kw! {}).set_text("Folders");
        target.tree(kw! {
            storepath: ".folders", hideValues: true, labelAttribute: "caption",
            dropTargetCb: "acceptDocument", dropTypes: "app/document", dropTags: "document",
            dropEffect: "copy", onDrop: "copyDocument", id: "drop-folders",
        });
        main_content
            .p(kw! { id: "last-drop" })
            .set_text("^.lastDrop");
        main_content
            .p(kw! { id: "last-drag-end" })
            .set_text("^.lastEnd");
    }

    // Checkboxes
    {
        let mut main_content = tabs.contentPane(kw! {title: "Checkboxes", pageName: "checks", datapath: "checks", padding: "12px", class: "example-page stack"});
        main_content.tree(kw! {
            storepath: ".nodes", checkedPaths: "^.checked", checkChildren: true,
            labelAttribute: "caption", hideValues: true, id: "checkbox-tree",
        });
        main_content
            .button(kw! { action: "this.SET('.checked', '')" })
            .set_text("Clear checks");
        main_content
            .div(kw! { class: "muted" })
            .set_text("Checked paths");
        main_content
            .code(kw! { id: "checked-paths" })
            .set_text("^.checked");
    }

    // Row actions
    {
        let mut content = tabs.contentPane(kw! {title: "Row actions", pageName: "row_actions", datapath: "rowActionsDemo", padding: "12px", class: "example-page stack"});
        content
            .h2(kw! {})
            .set_text("Act on a row without selecting it");
        let mut tree = content.tree(kw! {
            storepath: ".nodes", labelAttribute: "caption", hideValues: true,
            selectedPath: "^.selected", id: "row-actions-tree",
            class: "row-actions-demo-tree",
        });
        let mut actions = tree.rowActions(kw! { position: "end", actionState: "presentRowAction" });
        actions.button(
            kw! { icon: "info", rowAction: "inspect", action: "inspectRow", id: "inspect-row" },
        );
        let mut more = actions.dropDownButton(kw! { action: "inspectRow", id: "row-more" });
        more.set_text("More");
        let mut menu = more.menu(kw! {});
        let mut menuline = menu.menuline(kw! { caption: "Record row path", code: "record" });
        menuline.dataController(kw! { func: "recordRow" });
        let mut results = content.formlet(kw! { columns: 3, col_min_width: "10rem" });
        results.code(kw! { lbl: "Selected path", id: "selected-row-path" }).set_text("^.selected");
        results.code(kw! { lbl: "Last acted-on path", id: "acted-row-path" }).set_text("^.acted");
        results.div(kw! { lbl: "Last action", id: "row-action-message" }).set_text("^.message");
    }
    page
}
