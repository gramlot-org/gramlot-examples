import {GalleryPage} from '@gramlot/gramlot-examples/gallery';

export class Page extends GalleryPage {
    static devices = ['desktop', 'tablet', 'phone'];

    main(root) {
        const content = root.main({class: 'example-page stack', datapath: 'rowActionsDemo'});
        content.h2('Act on a row without selecting it');
        const tree = content.tree({
            storepath: '.nodes',
            labelAttribute: 'caption',
            hideValues: true,
            selectedPath: '^.selected',
            id: 'row-actions-tree',
            class: 'row-actions-demo-tree'
        });
        const actions = tree.rowActions({position: 'end', actionState: 'presentRowAction'});
        actions.button({icon: 'info', rowAction: 'inspect', action: 'inspectRow', id: 'inspect-row'});
        const more = actions.dropDownButton('More', {action: 'inspectRow', id: 'row-more'});
        more.menu().menuline({caption: 'Record row path', code: 'record'}).dataController({func: 'recordRow'});

        const results = content.formlet({columns: 3, col_min_width: '10rem'});
        results.code('^.selected', {lbl: 'Selected path', id: 'selected-row-path'});
        results.code('^.acted', {lbl: 'Last acted-on path', id: 'acted-row-path'});
        results.div('^.message', {lbl: 'Last action', id: 'row-action-message'});
    }
}
