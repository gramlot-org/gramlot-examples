"""Interactive composite widgets for the focus gallery."""


def composites(page):
    tree = page.section(class_='specimen', datapath='.composites.tree')
    tree.h2('Tree')
    tree.p('Expand a branch with Right, move with Up and Down, and select a document.')
    tree.tree(id='focus-tree', storepath='.documents', selectedPath='^.selected', hideValues=True)
    tree.output('^.selected', aria_label='Selected document')

    grid = page.section(class_='specimen', datapath='.composites.grid', form=True)
    grid.h2('Editable grid and search')
    grid.p('Compare focus in the toolbar, column headers, resize handles and cell editors.')
    frame = grid.frameGrid(storepath='.rows', rowMode='values', searchOn=True, height='185px')
    frame.grid.set_attr(id='focus-grid', rowHeaders=True)
    columns = frame.grid.struct()
    columns.column('title', name='Document', width='190px', edit=True)
    columns.column('copies', name='Copies', dtype='L', width='100px', edit=dict(validate_min=0))

    tabs = page.section(class_='specimen', datapath='.composites.tabs')
    tabs.h2('Tabs')
    book = tabs.tabContainer(id='focus-tabs', selectedPage='^.selected',
                             default_selectedPage='draft', height='140px')
    book.contentPane(title='Draft', pageName='draft', padding='8px').textbox(
        lbl='Draft title', value='^.title', default='Reading list')
    book.contentPane(title='Review', pageName='review', padding='8px').checkbox(
        label='Ready to publish', value='^.ready', default=False)

    commands = page.section(class_='specimen', datapath='.composites.commands')
    commands.h2('Toolbar and popup menu')
    commands.p('Compare adjacent commands and move through the open menu with the arrow keys.')
    bar = commands.menu(id='focus-toolbar', presentation='bar', aria_label='Document commands')
    bar.menuline(caption='Preview', action="this.SET('.last', 'Preview')")
    exports = bar.menuline(caption='Export').menu()
    exports.menuline(caption='Text', action="this.SET('.last', 'Export text')")
    exports.menuline(caption='PDF', action="this.SET('.last', 'Export PDF')")
    commands.output('^.last', aria_label='Last command', aria_live='polite')

    panels = page.section(class_='specimen', datapath='.composites.panels')
    panels.h2('Splitter and drawer')
    panels.p('Compare the resize separator with the button that opens and closes the drawer.')
    border = panels.borderContainer(id='focus-border', height='175px')
    tools = border.contentPane(region='left', width='^.width', default_width='140px',
                               minSize=80, splitter=True, drawer='^.open', default_drawer=True,
                               drawer_label='Tools', drawer_title='Tools', padding='8px')
    tools.checkbox(label='Show notes', value='^.notes', default=True)
    border.contentPane(region='center', padding='8px').textbox(
        lbl='Document title', value='^.title', default='Reading list')

    windows = page.section(class_='specimen', datapath='.composites.windows')
    windows.h2('Modal dialog and floating pane')
    actions = windows.menu(presentation='bar', aria_label='Window actions')
    actions.menuline(caption='Open dialog', action="this.SET('.dialogOpen', true)")
    actions.menuline(caption='Open floating pane', action="this.SET('.paneOpen', true)")
    dialog = windows.dialog(id='focus-dialog', title='Rename document', open='^.dialogOpen',
                            width='300px', height='170px')
    dialog.frame.center.textbox(lbl='New name', value='^.name', default='Reading list')
    dialog.frame.bottom.button('Done', action="this.SET('.dialogOpen', false)")
    floating = windows.floatingPane(id='focus-floating', title='Tools', open='^.paneOpen',
                                    width='270px', height='170px', resizable=True)
    floating.frame.center.checkbox(label='Show page numbers', value='^.numbers', default=True)
    floating.frame.bottom.button('Close tools', action="this.SET('.paneOpen', false)")

    editors = page.section(class_='specimen', datapath='.composites.editors')
    editors.h2('Code and rich text editors')
    editors.p('Open a tab and compare the editor surface with its toolbar controls.')
    modes = editors.tabContainer(id='focus-editors', selectedPage='^.selected',
                                 default_selectedPage='code', height='265px')
    modes.contentPane(title='CodeMirror', pageName='code').codeMirror(
        id='focus-code', value='^.code', language='python', height='205px')
    modes.contentPane(title='HTML', pageName='html').htmlEditor(
        id='focus-html', value='^.html', height='205px')
    modes.contentPane(title='Markdown', pageName='markdown').markdownEditor(
        id='focus-markdown', value='^.markdown', height='205px')

    charts = page.section(class_='specimen', datapath='.composites.chart')
    charts.h2('Chart settings and timeline')
    charts.p('Use the playback buttons or slider to change month. Open Chart settings to choose a field or series.')
    charts.chartPane(id='focus-chart', storepath='.sales',
                     configpath='.settings', height='375px')
