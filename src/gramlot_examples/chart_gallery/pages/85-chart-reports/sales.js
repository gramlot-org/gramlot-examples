import {galleryPageClass} from '@gramlot/gramlot-examples/gallery';
import {AsqueelPage} from '@gramlot/gramlot-js-server/db/asqueel';
import {chartReportClass} from '../../../base/chart_report.js';
export class Page extends chartReportClass(galleryPageClass(AsqueelPage)) {
    get provider() {return this.application.invoices.reports;}
    get geojson() {return this.application.invoices.stateGeoJSON();}

    static title = 'Live Australian sales · reusable charts';
}
