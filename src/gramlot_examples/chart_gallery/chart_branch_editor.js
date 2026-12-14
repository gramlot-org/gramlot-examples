const BRANCHES = [
    ['Engineering', 'eng'],
    ['Engineering / Platform', 'eng.platform'],
    ['Engineering / Product', 'eng.product'],
    ['Engineering / Quality', 'eng.quality'],
    ['Sales', 'sales'],
    ['Sales / Field', 'sales.field'],
    ['Sales / Inside', 'sales.inside'],
    ['Operations', 'ops'],
    ['Operations / Office', 'ops.office'],
    ['Operations / Support', 'ops.support'],
];

export function branchEditor(parent) {
    const editor = parent.formlet({ columns: 1, gap: '8px' });
    const picker = editor.select({ value: '^.branch', lbl: 'Parent node' });
    const stack = editor.stackContainer({ selectedPage: '^.branch', height: '380px' });
    for (const [caption, path] of BRANCHES) {
        picker.option(caption, { value: path });
        const pane = stack.contentPane({ pageName: path });
        const frame = pane.frameGrid({ storepath: `.budget.${path}`, rowMode: 'attributes', height: '100%' });
        const columns = frame.grid.struct();
        columns.column({ field: 'name', name: 'Name', width: '60%', edit: true });
        columns.column({ field: 'amount', name: 'Amount', width: '40%', dtype: 'L', edit: true });
    }
}
