import {GalleryPage} from '@gramlot/gramlot-examples/gallery';

export class Page extends GalleryPage {
    main(root) {
        const pane = root.div({class: 'example-page stack', datapath: 'lifecycle'});
        const actions = pane.menu({presentation: 'bar'});
        for (const [label, method] of [['Freeze', 'freeze'], ['Thaw', 'thaw'],
            ['Inspect Source and DOM', 'inspect'], ['Remove branch', 'remove']]) {
            actions.menuline({caption: label, id: method, action: method});
        }
        for (const [label, key] of [['Hook trace', 'trace'], ['Data ticks', 'ticks'], ['Lookup', 'lookup']]) {
            pane.h2(label); pane.p(`^.${key}`, {id: key});
        }
        const observed = pane.section({nodeId: 'observed', id: 'observed', class: 'card stack'});
        observed.h2('Observed branch');
        observed.p('^.ticks', {id: 'branch-ticks'});
        for (const [hook, stage] of [['_init', 'init'], ['_onBuilt', 'built'], ['_onStart', 'start']]) {
            observed.dataController({func: 'record', stage, [hook]: true});
        }
        observed.dataController({func: 'tick', _timing: 1, _onStart: true});
    }
}
