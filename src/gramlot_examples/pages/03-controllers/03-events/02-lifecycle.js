import {GalleryPage} from '@gramlot/gramlot-examples/gallery';

export class Page extends GalleryPage {
    main(root) {
        const pane = root.div({class: 'example-page stack', datapath: 'lifecycle'});
        const actions = pane.menu({presentation: 'bar'});
        for (const [label, method] of [['Freeze', 'freeze'], ['Thaw', 'thaw'],
            ['Inspect Source and DOM', 'inspect'], ['Remove branch', 'remove']]) {
            actions.menuline({caption: label, id: method, action: method});
        }
        const facts = pane.formlet({columns: 3, col_min_width: '12rem'});
        for (const [label, key] of [['Hook trace', 'trace'], ['Data ticks', 'ticks'], ['Lookup', 'lookup']]) {
            facts.div(`^.${key}`, {lbl: label, id: key});
        }
        const observed = pane.groupBox({lbl: 'Observed branch', nodeId: 'observed', id: 'observed'});
        observed.p('^.ticks', {id: 'branch-ticks'});
        for (const [hook, stage] of [['_init', 'init'], ['_onBuilt', 'built'], ['_onStart', 'start']]) {
            observed.dataController({func: 'record', stage, [hook]: true});
        }
        observed.dataController({func: 'tick', _timing: 1, _onStart: true});
    }
}
