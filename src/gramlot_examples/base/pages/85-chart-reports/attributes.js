import {ChartReportPage, FixtureChartReport, fixtureGeography} from '../../chart_report.js';
export class Page extends ChartReportPage {
    static title = 'Chart qualification · attributes rows';
    static rowMode = 'attributes';
    provider = new FixtureChartReport('attributes');
    geojson = fixtureGeography();
}
