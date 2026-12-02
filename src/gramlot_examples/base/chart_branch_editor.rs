use gramlot_rust_server::{kw, recipe::Pane};

const BRANCHES: &[(&str, &str)] = &[
    ("Engineering", "eng"),
    ("Engineering / Platform", "eng.platform"),
    ("Engineering / Product", "eng.product"),
    ("Engineering / Quality", "eng.quality"),
    ("Sales", "sales"),
    ("Sales / Field", "sales.field"),
    ("Sales / Inside", "sales.inside"),
    ("Operations", "ops"),
    ("Operations / Office", "ops.office"),
    ("Operations / Support", "ops.support"),
];

pub fn branch_editor(parent: &mut impl Pane) {
    let mut editor = parent.formlet(kw! { columns: 1, gap: "8px" });
    let mut picker = editor.select(kw! { value: "^.branch", lbl: "Parent node" });
    for &(caption, path) in BRANCHES {
        picker.option(kw! { value: path }).set_text(caption);
    }
    let mut stack = editor.stackContainer(kw! { selectedPage: "^.branch", height: "380px" });
    for &(_, path) in BRANCHES {
        let mut pane = stack.contentPane(kw! { pageName: path });
        let mut frame = pane.frameGrid(kw! {
            storepath: format!(".budget.{path}"), rowMode: "attributes", height: "100%",
        });
        let mut grid = frame.grid();
        let mut columns = grid.r#struct(kw! {});
        columns.column(kw! { field: "name", name: "Name", width: "60%", edit: true });
        columns.column(kw! { field: "amount", name: "Amount", width: "40%", dtype: "L", edit: true });
    }
}
