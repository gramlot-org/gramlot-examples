use gramlot_rust_server::{
    kw,
    recipe::{El, Pane},
};
pub fn main() -> Vec<El> {
    let mut page = Vec::new();
    let mut main_content =
        page.main(kw! { class: "example-page stack", datapath: "editorDemo", padding: "24px" });
    let mut options = main_content.details(kw! {});
    options
        .summary(kw! {})
        .set_text("Options · language, read only and disabled");
    options.filteringSelect(kw! {
        value: "^.document.settings.language",
        values: "python:Python,javascript:JavaScript,typescript:TypeScript,json:JSON,html:HTML,css:CSS,xml:XML,markdown:Markdown,sql:SQL,text:Plain text",
        lbl: "Language and sample", validate_notnull: true, id: "sample-language",
        default: "python",
    });
    options.checkbox(kw! { value: "^.document.readonly", label: "Read only", default: false });
    options.checkbox(kw! { value: "^.document.disabled", label: "Disabled", default: false });
    let mut editor = main_content.div(kw! { datapath: ".document" });
    editor.codeMirror(kw! {
        value: "^.source", language: "^.settings.language", height: "340px",
        id: "demo-editor", readonly: "^.readonly", disabled: "^.disabled",
        selfsubscribe_save: "this.SET('.saved', p_0.value)",
    });
    main_content.dataController(kw! {
        script: "this.SET('.document.source', snippets.getItem(language))",
        language: "^.document.settings.language", snippets: "=.snippets",
    });
    main_content
        .button(kw! {
            id: "save-snapshot",
            action: "this.SET('.document.saved', this.GET('.document.source'))",
        })
        .set_text("Save snapshot");
    main_content.h3(kw! {}).set_text("Live Data");
    main_content
        .pre(kw! { id: "live-draft" })
        .set_text("^.document.source");
    main_content.h3(kw! {}).set_text("Saved snapshot");
    main_content
        .pre(kw! { id: "saved-snapshot" })
        .set_text("^.document.saved");
    page
}
