import {Bag} from '@gramlot/gramlot/page';
import {GalleryPage} from '@gramlot/gramlot-examples/gallery';

export class Page extends GalleryPage {
    static devices = ['desktop', 'tablet', 'phone'];

    main(root) {
        const main_content = root.main({datapath: 'sieve', class: 'sieve-page'});
        this.controls(main_content);
        this.grid(main_content);
        this.explanation(main_content);
        main_content.dataController({func: 'reset', _onStart: true});
        main_content.dataFormula({result_path: '.interval', formula: 'running ? delay : 0', running: '^.running', delay: '^.delay', _init: true});
        main_content.dataController({func: 'step', _timing: '^.interval'});
    }

    controls(pane) {
        const bar = pane.menu({presentation:'bar'});
        for (const [caption, method, disabled] of [['Start', 'start', '^.running:=!!{} || {done}'],
                                                 ['Pause', 'pause', '^.running:=!{}'],
                                                 ['Step', 'step', '^.running:=!!{} || {done}'],
                                                 ['Reset', 'reset', false]]) {
            bar.menuline({caption, id:`sieve-${method}`, disabled, done:'^.done', action:method});
        }
        const speed = bar.menuline({group:true});
        speed.horizontalSlider({value: '^.delay', lbl: 'Seconds per step', min: 0.05, max: 1, step: 0.05,
            default: 0.25, live: true, class: 'sieve-speed'});
        speed.span('^.delay', {mask: '{} s', class: 'sieve-speed-value'});
        const facts = pane.div({class: 'sieve-facts'});
        facts.span('^.prime', {mask: 'Current prime: {}', visible: '^.prime:={} > 0'});
        facts.span('Current prime: —', {visible: '^.prime:=!{}'});
        for (const [path, label] of [['count', 'Primes found'], ['steps', 'Steps']]) {
            facts.span(`^.${path}`, {mask: `${label}: {}`});
        }
        pane.p('^.message', {class: 'sieve-message', role: 'status', id: 'sieve-message'});
    }

    grid(pane) {
        const legend = pane.div({class: 'sieve-legend'});
        for (const [state, label] of [['pending', 'Not visited'], ['prime', 'Prime'], ['composite', 'Composite'], ['excluded', '1 is not prime']]) {
            legend.span(label, {class: `sieve-key sieve-${state}`});
        }
        const grid = pane.div({class: 'sieve-grid', role: 'group', aria_label: 'Numbers 1 to 100'});
        for (let number = 1; number <= 100; number++) {
            grid.span(String(number), {class: `^.cells.n${number}:sieve-cell sieve-{}`,
                aria_label: `^.cells.n${number}:${number}: {}`,
                aria_current: `^.current:={} === ${number} ? 'step' : 'false'`});
        }
    }

    explanation(pane) {
        const guide = pane.details({class: 'sieve-guide'});
        guide.summary('How the animation works');
        for (const text of ['The timer calls step() every interval seconds. Zero stops the timer; Pause preserves the Data.',
                            'step() changes the cells in the Data Bag. It never finds or edits an HTML element.',
                            "Each cell's class is bound to its Data value. The bindings turn those updates into colors.",
                            'Step calls exactly the same method as the timer. Reset stops playback and replaces the initial state.']) guide.p(text);
    }
}
