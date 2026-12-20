"""Gallery-specific fields. The core supplies the shared sections."""


def gallery_settings(options):
    gallery = options.section("gallery", "Gallery")
    fields = gallery.formlet(columns=1, lbl_position="L")
    fields.filteringSelect(validate_notnull=True, lbl="Touch mode", id="gallery-touch-mode",
                           value="^_gramlot.settings.touchMode", default="auto",
                           values="auto:Automatic,on:On,off:Off")
    return gallery, fields
