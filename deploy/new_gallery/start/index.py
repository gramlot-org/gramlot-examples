from gramlot import MultiFramePage


class Page(MultiFramePage):
    title = "Gramlot galleries"

    def menubar(self, bar):
        self.openframe(bar, caption="Tutorial", icon="play", url="/tutorial_gallery/")
        self.openframe(bar, caption="Base", icon="home", url="/gallery/")
        bar.spacer(flex=1)
        self.opensettings(bar)

    def settings(self, pane):
        fields = super().settings(pane)
        # The settings go to the galleries and to their lessons with ``settings_change``.
        fields.filteringSelect(validate_notnull=True, lbl="Label position", id="gallery-label-position",
                               value="^_gramlot.settings.lbl_position", default="TL",
                               values="TL:Top left,TC:Top center,TR:Top right,"
                                      "L:Left,R:Right,BL:Bottom left,BC:Bottom center,BR:Bottom right")
        fields.filteringSelect(validate_notnull=True, lbl="Touch mode", id="gallery-touch-mode",
                               value="^_gramlot.settings.touchMode", default="auto",
                               values="auto:Automatic,on:On,off:Off")
        return fields
