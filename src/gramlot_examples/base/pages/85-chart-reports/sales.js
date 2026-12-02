import {reports, stateGeoJSON, codedGeoJSON} from '../../report_data.js';
import {ChartReportPage} from '../../chart_report.js';
export class Page extends ChartReportPage {
    provider = reports;
    get geojson() {return stateGeoJSON();}

    static title = 'Live Australian sales · reusable charts';
    // This page owns its read-only report provider.
}
