use gramlot_rust_server::{kw, recipe::{El, Pane}};

pub fn main() -> Vec<El> {
    let mut page = Vec::new();
    let mut form = page.formlet(kw! { datapath:"review", columns:1, max_width:"24rem" });
    form.horizontalSlider(kw! { lbl:"Number of stars", value:"^.limit", default:5,
        min:1, max:10, step:1, thin:true, showValue:true, live:true });
    form.starRating(kw! { lbl:"Your rating", value:"^.score", max:"^.limit", default:3, live:true });
    form.p(kw! { mask:"Rating: {}", role:"status" }).set_text("^.score");
    page
}
