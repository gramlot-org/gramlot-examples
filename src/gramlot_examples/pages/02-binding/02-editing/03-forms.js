import {GalleryPage} from '@gramlot/gramlot-examples/gallery';

const SHOWN = ['name', 'email', 'search', 'website', 'telephone', 'quantity', 'date', 'time', 'month',
    'week', 'accent', 'intensity', 'region', 'topics', 'note', 'updates'];

export class Page extends GalleryPage {

    main(root) {
        const pane = root.div({class: 'example-page stack', datapath: 'form'});
        const layout = pane.formlet({col_min_width: '22rem'});
        const form = layout.form();
        this.identity_fields(form);
        this.choice_fields(form);
        this.flags_and_actions(form);
        this.data_record(layout);
    }

    identity_fields(form) {
        const group = form.fieldset();
        group.legend('Identity');
        const identity = group.formlet({col_min_width: '14rem'});
        this.field(identity, 'Name', 'name', 'text', {required: true});
        this.field(identity, 'Email', 'email', 'email', {placeholder: 'name@example.org'});
        this.field(identity, 'Search', 'search', 'search', {placeholder: 'Find a topic'});
        this.field(identity, 'Website', 'website', 'url', {placeholder: 'https://example.org'});
        this.field(identity, 'Telephone', 'telephone', 'tel', {placeholder: '+1 555 0100'});
        this.field(identity, 'Password', 'password', 'password', {minlength: 8});

    }

    choice_fields(form) {
        const group = form.fieldset();
        group.legend('Choices and ranges');
        const choices = group.formlet({col_min_width: '14rem'});
        this.field(choices, 'Quantity', 'quantity', 'number', {min: 1, max: 20});
        for (const kind of ['date', 'time', 'month', 'week']) {
            this.field(choices, kind[0].toUpperCase() + kind.slice(1), kind, kind);
        }
        this.field(choices, 'Accent', 'accent', 'color');
        this.field(choices, 'Intensity', 'intensity', 'range', {min: 0, max: 100, step: 5, live: true});
        const select = choices.select({lbl: 'Region', id: 'region', name: 'region', value: '^.region'});
        for (const value of ['North', 'South', 'West']) select.option(value, {value: value.toLowerCase()});
        const topics = choices.select({lbl: 'Topics (multiple)', id: 'topics', name: 'topics', multiple: true, size: 3, value: '^.topics'});
        for (const topic of ['HTML', 'SVG', 'Source']) topics.option(topic, {value: topic.toLowerCase()});
        choices.textarea({lbl: 'Note', id: 'note', name: 'note', rows: 3, value: '^.note'});

    }

    flags_and_actions(form) {
        const group = form.fieldset();
        group.legend('Flags and states');
        const options = group.formlet({col_min_width: '14rem'});
        options.input({lbl: 'Receive updates', type: 'checkbox', id: 'updates', name: 'updates', value: '^.updates'});
        for (const value of ['daily', 'weekly']) {
            options.input({lbl: value[0].toUpperCase() + value.slice(1), type: 'radio', id: value, group: 'frequency', value: `^.frequency.${value}`});
        }
        options.input({lbl: 'Read-only code', type: 'text', id: 'code', value: 'DEMO-01', readonly: true});
        options.input({lbl: 'Unavailable choice', type: 'text', id: 'unavailable', value: 'Disabled', disabled: true});
        options.input({lbl: 'Attachment', type: 'file', id: 'attachment', name: 'attachment'});
        form.html_button('Submit unavailable', {type: 'submit', disabled: true});

    }

    data_record(layout) {
        const record = layout.aside({class: 'card stack'});
        record.h2('The Data record');
        const facts = record.formlet({columns: 2, col_min_width: '12rem'});
        for (const key of SHOWN) {
            facts.div(`^.${key}`, {lbl: key, id: `out-${key}`});
        }
        facts.div('^.frequency.weekly', {lbl: 'frequency.weekly', id: 'out-weekly'});

    }

    field(parent, label, key, kind, attrs = {}) {
        parent.input({lbl: label, type: kind, id: key, name: key, value: `^.${key}`, ...attrs});
    }
}
