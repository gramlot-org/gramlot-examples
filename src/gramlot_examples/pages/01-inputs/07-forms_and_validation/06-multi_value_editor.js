import {Bag} from '@gramlot/gramlot';
import {GalleryPage} from '@gramlot/gramlot-examples/gallery';

export class Page extends GalleryPage {
    static devices = ['desktop', 'tablet', 'phone'];

    main(root) {
        const main_content = root.main({datapath:'counter', class:'example-page stack', max_width:'54rem'});
        main_content.dataSetter({destination_path:'.props', value:null, caption:'Add a book', variant:'primary', disabled:false});
        main_content.dataSetter({destination_path:'.score', value:new Bag({title:'Books read', count:12, accent:'#39866d'})});

        const preview = main_content.section({class:'card', display:'flex', flex_wrap:'wrap', gap:'1rem',
            justify_content:'space-between', align_items:'center'});
        const summary = preview.div({display:'flex', gap:'1rem', align_items:'center', min_width:0});
        summary.div({width:'.45rem', height:'3rem', border_radius:'1rem', flex_shrink:0,
            background_color:'^.score.accent', aria_hidden:'true'});
        const text = summary.div({min_width:0, overflow_wrap:'anywhere'});
        text.div('^.score.title', {color:'var(--gramlot-text-secondary)'});
        text.strong('^.score.count', {id:'score-count', font_size:'2rem', aria_live:'polite'});
        preview.button('^.props?caption', {id:'add-item', variant:'^.props?variant', disabled:'^.props?disabled',
            action:"this.SET('.score.count', this.GET('.score.count') + 1)"});

        const editors = main_content.div({class:'grid', align_items:'start',
            grid_template_columns:'repeat(auto-fit, minmax(min(100%, 22rem), 1fr))'});
        this.buttonEditor(editors.section({class:'card stack', min_width:0}));
        this.scoreEditor(editors.section({class:'card stack', min_width:0}));
        main_content.p('Remove Disabled with ×. Choose disabled from the suggestions and press + to restore it.',
            {color:'var(--gramlot-text-secondary)'});
    }

    buttonEditor(pane) {
        pane.h3('Button attributes');
        const fields = new Bag();
        fields.setItem('caption', null, {label:'Caption', dtype:'T'});
        fields.setItem('variant', null, {label:'Variant', dtype:'T', widget:'filteringSelect',
            values:'standard:Standard,primary:Primary,secondary:Secondary,quiet:Quiet'});
        fields.setItem('disabled', null, {label:'Disabled', dtype:'B'});
        pane.dataSetter({destination_path:'.buttonFields', value:fields});
        pane.multiValueEditor({storepath:'.props', rowMode:'attributes', fields:'^.buttonFields'});
    }

    scoreEditor(pane) {
        pane.h3('Counter values');
        const fields = new Bag();
        fields.setItem('title', null, {label:'Title', dtype:'T'});
        fields.setItem('count', null, {label:'Count', dtype:'L'});
        fields.setItem('accent', null, {label:'Accent', dtype:'T', widget:'colorpicker'});
        pane.dataSetter({destination_path:'.scoreFields', value:fields});
        pane.multiValueEditor({storepath:'.score', rowMode:'values', fields:'^.scoreFields'});
    }
}
