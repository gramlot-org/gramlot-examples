use gramlot_rust_server::{
    kw,
    recipe::{El, Pane},
};
pub fn main() -> Vec<El> {
    let mut page = Vec::new();
    let mut main_content =
        page.main(kw! { datapath: "htmlDemo", padding: "24px", class: "example-page stack" });
    main_content.checkbox(kw! { value: "^.readonly", label: "Read only", default: false });
    let mut tabs = main_content.tabContainer(
        kw! { selectedPage: "^.view", height: "500px", default_selectedPage: "code" },
    );
    let mut content_pane =
        tabs.contentPane(kw! { title: "Code", pageName: "code", height: "100%" });
    content_pane.codeMirror(
        kw! { value: "^.content", language: "html", readonly: "^.readonly", height: "100%" },
    );
    let mut content_pane_2 =
        tabs.contentPane(kw! { title: "Preview", pageName: "preview", height: "100%" });
    content_pane_2.htmlPreview(kw! { value: "^.content", height: "100%" });
    let mut content_pane_3 =
        tabs.contentPane(kw! { title: "Rich text", pageName: "rich", height: "100%" });
    content_pane_3.htmlEditor(kw! { value: "^.content", readonly: "^.readonly", height: "100%" });
    main_content.h3(kw! {}).set_text("Live HTML in Data");
    main_content
        .pre(kw! { white_space: "pre-wrap", id: "live-html" })
        .set_text("^.content");
    page
}
