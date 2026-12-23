"""Asqueel only: materialized invoice selection and a bounded browser window."""
from gramlot_examples.gallery import GalleryPage
from gramlot_py_server.db.asqueel import AsqueelPage, VirtualSelectionStore

from genro_bag import Bag
from gramlot_examples.base.selection_trial import SelectionTrialPage, COLUMNS, ROW_LIMITS

LIMITS = (*ROW_LIMITS, 200000, 500000)
FIELDS = ('id','customer_name','state','invoice_number','invoice_date','product_code',
          'description','quantity','unit_price','tot_price')


class Page(GalleryPage, SelectionTrialPage, AsqueelPage):
    description = 'Asqueel only · Server selection, server search/sort, small browser window. Up to 500,000 invoice rows.'
    notes = (
        'The grid shows the threshold configured on the server. Small selections load completely; larger selections use cachedFetch. The browser normally retains 200 rows while the scrollbar represents the server total.',
        'Search matches every word across text columns on the server; it is not the typed searchOn syntax. Click headers to sort; Shift-click adds or reverses a sort column. Search and sort reset the window to the beginning.',
        'Materialization includes database-side creation of the cached result and its index. First window and scroll measure request to window ready; search has server and client-total timings. Client search total includes the 200 ms typing debounce. Final paint is excluded. Heights of unloaded rows are estimated.',
    )

    def timing_fields(self):
        return [('count_ms','Count / threshold'),('materialize_ms','Materialization'),
                ('first_ms','First window ready'),('window_ms','Server window read'),
                ('scroll_ms','Scroll → window ready'),('search_ms','Server search'),
                ('search_total_ms','Search → window ready'),('sort_ms','Server sort')]

    gramlots = []

    def load_source(self, pane):
        pane.dataSetter('.groups', Bag())
        pane.dataBinder('.groups', 'selection_groups')
        grouped = pane.grid(storepath='.groups', rowMode='attributes', height='136px', id='trial-groups').struct()
        grouped.column('dimension', name='State', width='60%')
        grouped.column('nrows', name='Invoice rows', dtype='L', width='40%')

        pane.dataSetter('.seed','')
        pane.dataSetter('.sort','')
        pane.dataBinder('.inbox','selection_window')
        pane.dataBinder('.ready','selection_ready')
        pane.windowSelection(ready='^.ready',inbox='^.inbox',limit='^.limit',seed='^.seed',
            sortedBy='^.sort',viewport='^.viewport',reload='^.reload',result='^.selection',
            metrics='^.metrics',status='^.status',display='none')

    def search_control(self, bar):
        bar.menuline(group=True).textbox(variant="search", value="^.seed", live=True,
            placeholder="Search all text columns", aria_label="Server search", width="280px")

    row_limits = LIMITS

    def configure_grid(self, frame):
        frame.grid.set_attr(windowInfo='^.selection.window',viewport='^.viewport',sortRequest='^.sort',rowResize=False)

    def status_details(self, facts):
        facts.span('^.selection.mode',mask='Mode: {}',id='trial-mode',margin_right='12px')
        facts.span('^.selection.resident',mask='Browser rows: {}',id='trial-resident',margin_right='12px')
        facts.span('^.selection.threshold',mask='Threshold: {}',id='trial-threshold')


class PageStore(VirtualSelectionStore):
    database = 'invoices'
    table = 'invc.invoice_row'
    fields = FIELDS
    columns = COLUMNS
    limits = LIMITS
    order_by = '$id'
    group_by = 'state'
