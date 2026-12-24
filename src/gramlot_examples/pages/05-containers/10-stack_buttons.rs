use gramlot_rust_server::{
    kw,
    recipe::{El, Pane, SourceReference},
};

pub fn main() -> Vec<El> {
    let mut page = Vec::new();
    let mut demo = page.main(kw! {class:"example-page stack", datapath:"notebook"});
    demo.dataSetter(kw! {destination_path:".page", value:"notes"});
    demo.p(kw! {}).set_text(
        "Write a note, switch pages and come back. All three controls follow the same Stack.",
    );
    let stack = SourceReference::new();
    let mut frame = demo.framePane(kw! {height:"19rem"});
    let mut top = frame.contentPane(kw! {region:"top", node_label:"top"});
    let mut bar = top.menu(kw! {presentation:"bar"});
    bar.menuline(kw! {group:true})
        .button(kw! {action:"this.SET('.page', 'notes')"})
        .set_text("Home");
    bar.menuline(kw! {group:true})
        .stackButtons(kw! {stack:stack.node_attr()});
    bar.spacer(kw! {flex:1});
    bar.menuline(kw! {group:true})
        .span(kw! {})
        .set_text("^.page");
    let mut center = frame.contentPane(kw! {region:"center", node_label:"center"});
    let mut pages = center
        .stackContainer(kw! {selectedPage:"^.page"})
        .with_reference(&stack);
    let mut notes = pages.contentPane(kw! {pageName:"notes",title:"Notes",padding:"1rem"});
    notes
        .p(kw! {})
        .set_text("This bar controls its parent Stack.");
    notes
        .menu(kw! {presentation:"bar"})
        .menuline(kw! {group:true})
        .stackButtons(kw! {stack:stack.node_attr()});
    notes.textbox(kw! {lbl:"Note",value:"^.note",live:true});
    let mut review = pages.contentPane(kw! {pageName:"review",title:"Review",padding:"1rem"});
    review.p(kw! {}).set_text("Your note");
    review.p(kw! {}).set_text("^.note");
    pages
        .contentPane(
            kw! {pageName:"draft", title:"Draft", closable:true, padding:"1rem",
            onClose:r#"return "Close the Draft page?""#},
        )
        .p(kw! {})
        .set_text("Close Draft with the cross.");
    demo.p(kw! {})
        .set_text("Standalone control linked by Source reference");
    demo.stackButtons(kw! {stack:stack.node_attr()});
    page
}
