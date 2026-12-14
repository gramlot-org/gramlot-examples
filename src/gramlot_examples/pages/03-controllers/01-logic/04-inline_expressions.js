import {GalleryPage} from '@gramlot/gramlot-examples/gallery';

export class Page extends GalleryPage {

    main(root) {
        const pane = root.div({class: 'example-page stack', datapath: 'player'});
        const form = pane.formlet({class: "card", col_min_width: "14rem"});
        form.textbox({lbl: "First name", id: "first", live: true, value: "^.first"});
        form.textbox({lbl: "Last name", id: "last", live: true, value: "^.last"});
        form.horizontalSlider({lbl: "Score", min: 0, max: 100, live: true, id: "score", value: "^.score"});
        form.checkbox({label: "I accept the rules", id: "accepted", value: "^.accepted"});
        const result = pane.section({class: 'card stack'});
        result.h2("==first + ' ' + last", {first: '^.first', last: '^.last', id: 'full-name'});
        result.p("==score >= 50 ? 'Passed' : 'Not yet'", {score: '^.score', id: 'verdict',
            class: "==score >= 50 ? 'status status--success' : 'status status--error'",
            title: "=='Score ' + score + ' of 100'"});
        const bar = result.svg({viewBox: '0 0 300 20', role: 'img', aria_label: 'Score bar', class: 'example-art'});
        bar.rect({x: 0, y: 0, height: 20, width: '==score * 3', score: '^.score', fill: 'var(--gramlot-action)', id: 'bar'});
        result.button('Start', {disabled: '==!accepted', accepted: '^.accepted', id: 'start',
            action: "this.SET('.started', true)"});
        result.p('Started', {visible: '^.started', id: 'started', class: 'muted'});

    }
}
