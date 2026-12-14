"""Branch editor shared by the hierarchy chart lessons."""
BRANCHES = (
    ('Engineering', 'eng'),
    ('Engineering / Platform', 'eng.platform'),
    ('Engineering / Product', 'eng.product'),
    ('Engineering / Quality', 'eng.quality'),
    ('Sales', 'sales'),
    ('Sales / Field', 'sales.field'),
    ('Sales / Inside', 'sales.inside'),
    ('Operations', 'ops'),
    ('Operations / Office', 'ops.office'),
    ('Operations / Support', 'ops.support'),
)


def branch_editor(parent):
    editor = parent.formlet(columns=1, gap='8px')
    picker = editor.select(value='^.branch', lbl='Parent node')
    stack = editor.stackContainer(selectedPage='^.branch', height='380px')
    for caption, path in BRANCHES:
        picker.option(caption, value=path)
        pane = stack.contentPane(pageName=path)
        frame = pane.frameGrid(storepath=f'.budget.{path}', rowMode='attributes', height='100%')
        columns = frame.grid.struct()
        columns.column('name', name='Name', width='60%', edit=True)
        columns.column('amount', name='Amount', width='40%', dtype='L', edit=True)
