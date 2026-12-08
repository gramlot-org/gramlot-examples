import {GalleryPage} from '@gramlot/gramlot-examples/gallery';

export class Page extends GalleryPage {
    static devices = ['desktop', 'tablet', 'phone'];

    main(root) {
        const main_content = root.main({class: 'layout-canvas'});
        const border = main_content.borderContainer({
            id: 'handles-demo', datapath: 'workspace',
            height: '100%',
            max_width: '64rem',
            border: '1px solid var(--gramlot-border-control)',
            rounded: 12,
        });
        const surface = 'var(--gramlot-surface-subtle)';
        const search = border.contentPane({
            region: 'top',
            height: '80px',
            splitter: true,
            drawer: '^.drawerSearch',
            drawer_icon: 'search',
            drawer_label: 'Search',
            minSize: 36,
            padding: '10px',
            background: surface,
        });
        search.textbox({
            value: '^.search',
            variant: "search", lbl: 'Search customers',
            placeholder: 'Type a name',
        });
        const filters = border.contentPane({
            region: 'left',
            width: '^.filtersWidth',
            splitter: true,
            drawer: '^.drawerFilters',
            drawer_label: 'Filters',
            minSize: 70,
            padding: '10px',
            background: surface,
        });
        filters.h3('Filters');
        const choices = filters.formlet({columns: 1});
        choices.checkbox({ value: '^.active', label: 'Active only', mode: 'switch' });
        choices.radioButtonText({
            value: '^.delivery',
            values: 'standard:Standard,express:Express,pickup:Pick up',
            cols: 1,
        });
        const details = border.contentPane({
            region: 'right',
            width: 'min(180px, 30vw)',
            splitter: true,
            drawer: '^.drawerDetails',
            drawer_label: 'Details',
            minSize: 70,
            padding: '10px',
            background: surface,
        });
        details.h3('Customer details');
        details.textbox({ value: '^.customer', lbl: 'Customer', width: '100%' });
        border
            .contentPane({
                region: 'bottom',
                height: '64px',
                splitter: true,
                drawer: '^.drawerOutput',
                drawer_label: 'Output',
                minSize: 36,
                padding: '10px',
                background: surface,
            })
            .p('^.note', { mask: 'Shared note: {}' });
        const center = border.contentPane({
            region: 'center',
            padding: '16px',
            background: 'var(--gramlot-surface)',
        });
        center.h2('Customer workspace');
        center.p('^.customer', { mask: 'Customer: {}' });
        center.p('^.delivery', { mask: 'Delivery: {}' });
        center.textbox({
            id: 'handles-note',
            value: '^.note',
            lbl: 'Retained value',
            width: '100%',
            max_width: '18rem',
        });
    }
}
