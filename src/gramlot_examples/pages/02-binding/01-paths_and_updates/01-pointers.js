import {GalleryPage} from '@gramlot/gramlot-examples/gallery';

export class Page extends GalleryPage {

    main(root) {
        const pane = root.div({class: 'example-page stack'});
        pane.h1('^settings.caption', {id: 'caption'});
        pane.p('^settings.intro', {class: 'muted'});

        const settings = pane.groupBox({lbl: 'Relative pointers', datapath: 'settings', nodeId: 'settings'});
        settings.textbox({lbl: 'Caption', value: '^.caption', id: 'caption-field'});
        settings.p('=.caption', {id: 'first-caption', title: 'Read once with =: it does not follow the field.'});

        const person = pane.groupBox({lbl: 'Symbolic and attribute pointers', datapath: 'person', formId: 'person'});
        const facts = person.formlet({columns: 2, col_min_width: '12rem'});
        facts.div('^#settings.caption', {lbl: '#settings.caption', id: 'symbolic'});
        facts.div('^#FORM.name', {lbl: '#FORM.name', id: 'form-name'});
        facts.div('^.name?role', {lbl: '.name?role', id: 'role'});
        person.textbox({lbl: 'Role', value: '^.name?role', id: 'role-field'});

        const anchor = pane.groupBox({lbl: 'An anchor outside a nested context', datapath: 'contexts', _anchor: true});
        const child = anchor.div({datapath: '.child'});
        child.p('^.name', {id: 'local-name'});
        child.p('^#ANCHOR.name', {id: 'anchor-name'});
        child.p('^.#parent.name', {id: 'parent-name'});

    }
}
