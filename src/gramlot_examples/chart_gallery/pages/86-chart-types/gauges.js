import {GalleryPage} from '@gramlot/gramlot-examples/gallery';

const THRESHOLDS = '65:#e6a23c,85:#c23531';

export class Page extends GalleryPage {
    static title = 'Charts · Gauges';

    main(root) {
        const pane = root.main({ datapath: 'gauges', padding: '12px 20px' });
        const form = pane.formlet({ class: 'card stack', width: '100%', max_width: '32rem' });
        form.horizontalSlider({
            id: 'value', value: '^.value', lbl: 'Value', min: '^.min', max: '^.max', step: 1,
            live: true, default: 62,
        });
        form.filteringSelect({
            id: 'presentation', value: '^.presentation', lbl: 'Presentation',
            values: 'needle,ring,arc', default: 'needle',
        });
        form.numberTextBox({ id: 'min', value: '^.min', lbl: 'Min', dtype: 'L', default: 0 });
        form.numberTextBox({
            id: 'max', value: '^.max', lbl: 'Max', dtype: 'L', default: 100,
        });
        form.textbox({
            id: 'thresholds', value: '^.thresholds', lbl: 'Thresholds', default: THRESHOLDS,
        });
        form.textbox({ id: 'mask', value: '^.mask', lbl: 'Mask', default: '{} %' });
        form.p('^.value', { mask: 'Value in Data: {}' });

        const row = pane.formlet({ class: "gauge-row", col_min_width: "220px", gap: "12px", margin_top: "12px" });
        for (const [presentation, caption] of [['needle', 'Needle'], ['ring', 'Ring'], ['arc', 'Arc']]) {
            const cell = row.div({ height: '240px' });
            cell.gauge('^.value', {
                min: '^.min', max: '^.max', mask: '^.mask', thresholds: '^.thresholds',
                presentation: presentation, caption: caption,
            });
        }

        const cpu = pane.div({ margin_top: '12px', max_width: '32rem' });
        cpu.horizontalSlider({
            id: 'cpu', value: '^.cpu?percent', lbl: 'CPU attribute', min: 0, max: 100,
            step: 1, live: true,
        });
        const cell = cpu.div({ height: '240px' });
        cell.gauge('^.cpu?percent', {
            mask: '{} %', thresholds: '^.thresholds', presentation: '^.presentation',
            caption: 'CPU (attribute form)',
        });
    }
}
