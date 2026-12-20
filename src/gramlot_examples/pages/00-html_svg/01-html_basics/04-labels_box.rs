use gramlot_rust_server::{
    kw,
    recipe::{El, Pane},
};

pub fn main() -> Vec<El> {
    let mut page = Vec::new();
    let mut fields =
        page.formlet(kw! { columns:1, datapath:"contact", lbl_position:"L", box_c_width:"100%" });
    fields.textbox(kw! { lbl:"Name", value:"^.name", live:true });
    fields.div(kw! { lbl:"Preview" }).set_text("^.name");
    page
}
