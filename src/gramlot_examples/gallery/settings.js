// Gallery-specific fields. The core supplies the shared sections.
export function gallerySettings(options) {
    const gallery = options.section('gallery','Gallery');
    const fields = gallery.formlet({columns:1, lbl_position:'L'});
    fields.filteringSelect({validate_notnull:true, lbl:'Touch mode', id:'gallery-touch-mode',
        value:'^_gramlot.settings.touchMode', default:'auto', values:'auto:Automatic,on:On,off:Off'});
    return fields;
}
