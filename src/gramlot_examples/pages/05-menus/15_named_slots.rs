use gramlot_rust_server::{
    kw,
    recipe::{El, Pane, SourceReference},
};
use serde_json::json;

pub fn main() -> Vec<El> {
    let mut page = Vec::new();
    let owner = SourceReference::new();
    let mut demo = page
        .main(kw! {class:"example-page stack",datapath:"supplies"})
        .with_reference(&owner);
    demo.p(kw! {}).set_text("Packing list");
    demo.p(kw! {})
        .set_text("Choose a preset, search for a product or double-click a row to edit it.");
    demo.dataSetter(kw! {destination_path:".rows",value:json!({
        "pens":{"product":"Pens","quantity":12},"pads":{"product":"Pads","quantity":1}
    })});
    let mut frame = demo.frameGrid(
        kw! {storepath:".rows",rowMode:"values",selectionMode:"multi",
        height:"19rem",searchOn:true,duprow:true,delrow:true},
    );
    let mut top = frame.top();
    let mut bar = top.menu(kw! {presentation:"bar"});
    let mut trigger = bar.menuline(kw! {caption:"New row",icon:"new"});
    let mut add = trigger.menu(kw! {});
    for (caption, product, quantity) in [("Single pad", "Pads", 1), ("Box of pens", "Pens", 12)] {
        add.menuline(kw! {caption:caption,command:"grid:addrow",
        parameters:json!({"defaults":{"product":product,"quantity":quantity}})});
    }
    let mut grid = frame.grid();
    let mut columns = grid.r#struct(kw! {});
    columns.column(kw! {field:"product",name:"Product"});
    columns.column(kw! {field:"quantity",name:"Quantity",dtype:"L",edit:true});
    let mut form = grid.linkedForm(kw! {frameCode:"packing",store:"memory",identifier:"nodelabel",
        datapath:".detail", attachTo:owner.node_attr(),dialog_title:"Packing item",dialog_width:"30rem",
        dialog_height:"16rem",toolbar:"navigation,*,semaphore,delete,add,revert,save,locker"});
    let mut record = form.record();
    let mut fields = record.formlet(kw! {columns:2,margin:"1rem",gap:"1rem"});
    fields.textbox(kw! {lbl:"Product",value:"^.product",validate_notnull:true});
    fields.numberTextBox(kw! {lbl:"Quantity",dtype:"L",value:"^.quantity"});
    page
}
