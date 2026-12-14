import {GalleryPage} from '@gramlot/gramlot-examples/gallery';

export class Page extends GalleryPage {

    main(root) {
        const pane = root.div({class: 'example-page stack', datapath: 'board'});
        const actions = pane.menu({presentation: 'bar'});
        for (const [label, method] of [['Freeze', 'freeze'], ['Increment Data count', 'add'],
            ['Remove last item', 'removeLast'], ['Thaw', 'thaw']]) {
            actions.menuline({caption: label, id: method, action: method});
        }
        pane.p('^.frozen', {id: 'frozen', mask: 'Structural updates frozen: {}', class: 'muted'});

        const board = pane.section({nodeId: 'board', class: 'card stack'});
        board.h2('A branch that can be frozen');
        board.p('^.count', {id: 'count'});
        const items = board.ul({nodeId: 'items', id: 'items'});
        for (const number of [1, 2, 3]) items.li(`Item ${number}`);

    }
}
