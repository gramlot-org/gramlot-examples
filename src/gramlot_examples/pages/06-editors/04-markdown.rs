use gramlot_rust_server::{
    kw,
    recipe::{El, Pane},
};
pub fn main() -> Vec<El> {
    let mut page = Vec::new();
    let mut main_content =
        page.main(kw! { datapath: "markdownDemo", padding: "24px", class: "example-page stack" });
    main_content.checkbox(kw! { value: "^.readonly", label: "Read only", default: false });
    main_content
        .checkbox(kw! { value: "^.allowHtml", label: "Allow embedded HTML", default: false });
    let mut tabs = main_content.tabContainer(
        kw! { selectedPage: "^.view", height: "500px", default_selectedPage: "code" },
    );
    let mut content_pane =
        tabs.contentPane(kw! { title: "Code", pageName: "code", height: "100%" });
    content_pane.codeMirror(kw! {
        value: "^.content", language: "markdown", readonly: "^.readonly", height: "100%",
    });
    let mut content_pane_2 =
        tabs.contentPane(kw! { title: "Preview", pageName: "preview", height: "100%" });
    content_pane_2
        .markdownPreview(kw! { value: "^.content", allowHtml: "^.allowHtml", height: "100%" });
    let mut content_pane_3 =
        tabs.contentPane(kw! { title: "Rich text", pageName: "rich", height: "100%" });
    content_pane_3
        .markdownEditor(kw! { value: "^.content", readonly: "^.readonly", height: "100%" });
    main_content.h3(kw! {}).set_text("Live Markdown in Data");
    main_content
        .pre(kw! { white_space: "pre-wrap", id: "live-markdown" })
        .set_text("^.content");
    page
}
