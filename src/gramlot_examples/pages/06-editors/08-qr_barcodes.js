import barcodes from '@gramlot/gramlot/collections/barcodes';
import {GalleryPage} from '@gramlot/gramlot-examples/gallery';

export class Page extends GalleryPage {
    static gramlots = [barcodes];

    main(root) {
        const main_content = root.main({datapath: 'codes', class: 'example-page grid code-samples', padding: '1rem'});

        const qr = main_content.groupBox({lbl: 'QR code', datapath: '.qr', class: 'stack'});
        qr.qrCode({class: 'code-preview', value: '^.value', size: 198});
        qr.textbox({lbl: 'Text or URL', value: '^.value', live: true, width: '100%'});
        qr.p('Edit the text, then scan the code with your phone.');

        const linear = main_content.groupBox({lbl: 'Barcode', datapath: '.linear', class: 'stack'});
        const options = '=_gramlot.widgets.enum?widget=barCode&property=format';
        linear.filteringSelect({lbl: 'Format', value: '^.format', values: options, default: 'CODE128'});
        linear.menu({value: '^.format', values: options});
        linear.barCode({value: '^.value', format: '^.format', class: 'code-preview'});
        linear.textbox({lbl: 'Value', value: '^.value', live: true, width: '100%'});
        linear.button('Restore sample', {fire: '.restore'});
        linear.dataController({
            script: "this.SET('.value', samples.getItem(format))",
            format: '^.format', samples: '=.samples', restore: '^.restore', _onStart: true,
        });
    }
}
