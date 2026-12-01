use gramlot_rust_server::{
    kw,
    recipe::{El, Pane},
};
pub fn main() -> Vec<El> {
    let mut page = Vec::new();
    let mut main_content = page.main(kw! { datapath: "estimate", class: "estimate-page" });
    let mut fields =
        main_content.formlet(kw! { columns: 1, lbl_position: "TL", box_c_width: "100%" });
    fields.filteringSelect(kw! {
        value: "^.room", lbl: "Room", id: "room",
        values: "classic:Classic,superior:Superior", validate_notnull: true,
    });
    fields.numberTextBox(kw! {
        value: "^.guests", lbl: "Guests", id: "guests", dtype: "L",
        validate_notnull: true, validate_min: 1, validate_max: 4,
    });
    fields.numberTextBox(kw! {
        value: "^.nights", lbl: "Nights", id: "nights", dtype: "L",
        validate_notnull: true, validate_min: 1, validate_max: 30,
    });
    main_content.dataFormula(kw! {
        result_path: ".rate", formula: "room === 'superior' ? 140 : 90", room: "^.room",
        _init: true,
    });
    main_content.dataFormula(kw! {
        result_path: ".extra", formula: "Math.max(guests - 2, 0) * 25",
        guests: "^.guests", _init: true,
    });
    main_content.dataFormula(kw! {
        result_path: ".nightly", formula: "rate + extra", rate: "^.rate",
        extra: "^.extra", _init: true,
    });
    main_content.dataFormula(kw! {
        result_path: ".subtotal", formula: "nightly * nights", nightly: "^.nightly",
        nights: "^.nights", _init: true,
    });
    main_content.dataFormula(kw! {
        result_path: ".discount", formula: "nights >= 7 ? subtotal * 0.10 : 0",
        nights: "^.nights", subtotal: "^.subtotal", _init: true,
    });
    main_content.dataFormula(kw! {
        result_path: ".total", formula: "subtotal - discount", subtotal: "^.subtotal",
        discount: "^.discount", _init: true,
    });
    main_content.dataFormula(kw! {
        result_path: ".deposit", formula: "Math.round(total * 0.30)", total: "^.total",
        _init: true,
    });
    let mut costs =
        main_content.section(kw! { class: "estimate-costs", aria_label: "Calculation breakdown" });
    costs
        .p(kw! { mask: "Room / night · €{}", id: "rate" })
        .set_text("^.rate");
    costs
        .p(kw! { mask: "Extra guests / night · €{}", id: "extra" })
        .set_text("^.extra");
    costs
        .p(kw! { mask: "Nightly price · €{}", id: "nightly" })
        .set_text("^.nightly");
    costs
        .p(kw! { mask: "Stay subtotal · €{}", id: "subtotal" })
        .set_text("^.subtotal");
    costs
        .p(kw! { mask: "Long-stay discount · −€{}", id: "discount" })
        .set_text("^.discount");
    costs
        .p(kw! { mask: "Stay total · €{}", id: "total" })
        .set_text("^.total");
    costs
        .p(kw! { mask: "30% deposit · €{}", id: "deposit" })
        .set_text("^.deposit");
    let mut button = main_content.button(kw! { id: "prepare" });
    button.set_text("Prepare summary");
    button.dataController(
        kw! { script: "this.SET('.summary', 'Stay estimate: €' + total)", total: "=.total" },
    );
    main_content
        .p(kw! { id: "summary", aria_live: "polite" })
        .set_text("^.summary");
    page
}
