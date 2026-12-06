import {GalleryPage} from '@gramlot/gramlot-examples/gallery';

export class Page extends GalleryPage {

    main(root) {
        const pane = root.div({class: 'example-page stack'});
        pane.h1('^settings.caption', {id: 'caption'});
        pane.p('^settings.intro', {class: 'muted'});

        const settings = pane.section({datapath: 'settings', nodeId: 'settings', class: 'card stack'});
        settings.h2('Relative pointers');
        settings.html_label('Caption', {for: 'caption-field'});
        settings.input({value: '^.caption', id: 'caption-field'});
        settings.p('=.caption', {id: 'first-caption', title: 'Read once with =: it does not follow the field.'});

        const person = pane.section({datapath: 'person', formId: 'person', class: 'card stack'});
        person.h2('Symbolic and attribute pointers');
        const facts = person.formlet({columns: 2, col_min_width: '12rem'});
        facts.div('^#settings.caption', {lbl: '#settings.caption', id: 'symbolic'});
        facts.div('^#FORM.name', {lbl: '#FORM.name', id: 'form-name'});
        facts.div('^.name?role', {lbl: '.name?role', id: 'role'});
        person.html_label('Role', {for: 'role-field'});
        person.input({value: '^.name?role', id: 'role-field'});

        const anchor = pane.section({datapath: 'contexts', _anchor: true, class: 'card stack'});
        anchor.h2('An anchor outside a nested context');
        const child = anchor.div({datapath: '.child'});
        child.p('^.name', {id: 'local-name'});
        child.p('^#ANCHOR.name', {id: 'anchor-name'});
        child.p('^.#parent.name', {id: 'parent-name'});

    }
}
