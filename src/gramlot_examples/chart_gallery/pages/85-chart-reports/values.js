import {ChartReportPage, FixtureChartReport, fixtureGeography} from '../../../base/chart_report.js';
export class Page extends ChartReportPage {
    static title = 'Chart qualification · values rows';
    static rowMode = 'values';
    provider = new FixtureChartReport('values');
    geojson = fixtureGeography();
}
