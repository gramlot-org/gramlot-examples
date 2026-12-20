use gramlot_rust_server::{
    kw,
    recipe::{El, Pane},
};

pub fn main() -> Vec<El> {
    let mut page = Vec::new();
    let mut canvas = page.canvasSvg(kw! {height:"350px", width:"100%"});
    let mut svg = canvas.svg(kw! {
        movable:true, width:600, height:280, style:"max-inline-size:none", viewBox:"0 0 600 280"
    });
    svg.line(kw! {
        moveFrom:"A", moveTo:"B", x1:90, y1:80, x2:260, y2:80, stroke:"slategray", stroke_width:2
    });
    svg.path(kw! {
        moveFrom:"B", moveTo:"C", d:"M260 80 C390 80 390 200 510 200",
        stroke:"slategray", stroke_width:2, fill:"none"
    });

    for (key, parent, x, y) in [
        ("A", None, 90, 80),
        ("B", Some("A"), 260, 80),
        ("C", Some("B"), 510, 200),
    ] {
        let mut node = svg.g(kw! {
            movable:true, moveId:key, transform:format!("translate({x} {y})")
        });
        if let Some(id) = parent {
            node.set_attrs(kw! {moveParent:id});
        }
        node.circle(kw! {r:26, fill:"teal"});
        node.text(kw! {text_anchor:"middle", y:5, fill:"white"})
            .set_text(key);
    }
    page
}
