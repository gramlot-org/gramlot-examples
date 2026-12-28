use gramlot_rust_server::{
    bag::{Bag, BagNode},
    kw,
    recipe::{Child, El, Pane},
};
use serde_json::{json, Value};

pub fn main() -> Vec<El> {
    let mut page = Vec::new();
    let mut tabs = page.tabContainer(kw! {height:"min(670px, 94vh)", width:"100%"});
    for (code, title) in [
        ("draft", "New invoice"),
        ("existing", "Invoice 104"),
        ("locked", "Read only"),
        ("repeat", "Allow repeats"),
    ] {
        invoice(
            tabs.contentPane(kw! {title:title, datapath:code, padding:"10px"}),
            code,
        );
    }
    page
}

fn invoice(mut pane: Child<'_>, code: &str) {
    let locked = code == "locked";
    let catalog: Bag = [
        ("P01", "Desk lamp", 45, 22),
        ("P02", "Desk chair", 120, 10),
        ("P03", "Oak desk", 350, 22),
        ("P04", "Notebook", 5, 4),
        ("P05", "Pen set", 12, 22),
        ("P06", "Bookcase", 180, 10),
        ("P07", "Retired shelf", 70, 22),
    ]
    .into_iter()
    .map(|(id, name, price, rate)| {
        BagNode::new(id, Value::Null)
            .attr("id", id)
            .attr("description", name)
            .attr("unit_price", price)
            .attr("vat_rate", rate)
            .attr("status", if id == "P07" { "retired" } else { "active" })
    })
    .collect();
    pane.dataSetter(kw! {destination_path:".lines.products", value:catalog});
    pane.dataSetter(kw! {destination_path:".lines.rows", value:Bag::default()});
    pane.h2(kw! {}).set_text(if code == "existing" {
        "Invoice 104::[en]"
    } else {
        "Invoice · Studio Nord::[en]"
    });
    pane.p(kw! {}).set_text(if locked {
        "This invoice is read only.::[en]"
    } else {
        "Select products with Pick records. Double-click a quantity to edit it.::[en]"
    });
    let mut form = pane.div(kw! {form:true, _workspace:true, datapath:".lines",
    selfsubscribe_formStatus:"this.SET('#WORKSPACE.canSave',p_0.canSave)"});
    let toolbar = if locked { "picker" } else { "picker,delrow" };
    let mut frame = form.frameGrid(kw! {
        storepath:".rows", rowMode:"values", height:"min(340px, 46vh)", disabled:locked,
        toolbar:toolbar, picker:"product_id", picker_storepath:".products",
        picker_identifier:"id", picker_columns:"id,description,unit_price,vat_rate",
        picker_searchOn:"id,description", picker_nodup:code != "repeat",
        picker_filter:json!({"columns":["status"],"dtype":"T","value":"^active$"}),
        picker_mapping:json!({"description":"description"}), picker_defaults:json!({}), footer:"Totals::[en]"
    });
    let mut grid = frame.grid();
    let mut s = grid.r#struct(kw! {});
    s.column(kw! {field:"product_id", name:"Code", width:"75px"});
    s.column(kw! {field:"description", name:"Product", width:"150px"});
    s.column(kw! {field:"quantity", name:"Qty", width:"72px", dtype:"L", edit:json!({"validate_min":1}), editDisabled:locked});
    s.column(kw! {field:"unit_price", name:"Unit price", width:"105px", dtype:"N", format:"0.00"});
    s.column(kw! {field:"vat_rate", name:"VAT %", width:"78px", dtype:"L"});
    for (field, name, formula) in [
        ("net", "Net", "quantity * unit_price"),
        ("vat", "VAT", "net * vat_rate / 100"),
        ("gross", "Gross", "net + vat"),
    ] {
        s.column(
            kw! {field:field, name:name, width:"105px", dtype:"N", calculated:true,
            formula:formula, format:"0.00", totalize:true, footer_format:"0.00"},
        );
    }
    form.dataController(kw! {func:"loadInvoice", code:code, _onBuilt:true});
    form.dataController(kw! {func:"priceLines", rows:"^.rows", catalog:"=.products", _delay:1});
    let mut summary =
        form.div(kw! {display:"flex", flex_wrap:"wrap", gap:"12px", margin_top:"8px"});
    for (path, label) in [
        ("^.totalize.net", "Net::[en]"),
        ("^.totalize.vat", "VAT::[en]"),
        ("^.totalize.gross", "Gross::[en]"),
    ] {
        summary
            .span(kw! {lbl:label,dtype:"N",format:"0.00",font_weight:"600"})
            .set_text(path);
    }
    if !locked {
        let mut actions = form.div(kw! {display:"flex",gap:"8px",margin_top:"10px"});
        actions
            .button(kw! {action:"saveInvoice",invoiceCode:code,disabled:"^#WORKSPACE.canSave:=!{}"})
            .set_text("Save");
        actions
            .button(kw! {action:"discardInvoice"})
            .set_text("Discard");
    }
    pane.p(kw! {})
        .set_text("Test data only · prices in EUR::[en]");
}
