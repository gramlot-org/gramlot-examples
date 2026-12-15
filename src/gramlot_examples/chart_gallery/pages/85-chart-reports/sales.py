from gramlot_py_server.db.asqueel import AsqueelPage
from gramlot_examples.base.chart_report import ChartReportPage

class Page(ChartReportPage, AsqueelPage):
    title='Live Australian sales · reusable charts'

    @property
    def provider(self):
        return self.application.invoices.sales_charts

    @property
    def geojson(self):
        return self.application.invoices.report_geojson
