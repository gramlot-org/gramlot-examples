"""A polyphonic synthesizer: Page in Python. The browser file is 03-synthesizer_aux.js beside it."""

from urllib.parse import quote

from gramlot_examples.gallery import GalleryPage

NOTE_NAMES = ["C", "C#", "D", "D#", "E", "F", "F#", "G", "G#", "A", "A#", "B"]
WHITE_WIDTH = 40
WHITE_HEIGHT = 200
BLACK_WIDTH = 24
BLACK_HEIGHT = 125
LAYERS = ["osc1", "osc2", "osc3"]
# The waveform choices: value, caption and the SVG path of one icon, drawn on a 24x24 grid.
WAVEFORMS = [
    ("sine", "Sine", "M2 12 C5 2 8 2 12 12 C16 22 19 22 22 12"),
    ("triangle", "Triangle", "M2 12 L7 4 L17 20 L22 12"),
    ("sawtooth", "Saw", "M2 18 L12 6 L12 18 L22 6 L22 18"),
    ("square", "Square", "M2 18 L2 6 L12 6 L12 18 L22 18 L22 6"),
]


def wave_icon(path):
    """An image asset URL with one waveform path; the toolbar paints it with icon_color.
    The safe characters are those of JavaScript encodeURIComponent, so the URL matches waveIcon."""
    svg = (f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"><path d="{path}" fill="none" stroke="#000" '
           'stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round"/></svg>')
    return "data:image/svg+xml," + quote(svg, safe="-_.!~*'()")


class Page(GalleryPage):
    """Three octaves, C3 to C6 before the Octave transpose. Each key writes the note and its intensity
    under `keyboard`. The intensity is 1 at the top of the key and 127 at its bottom edge.
    Every held note sounds: `keyboard.held` holds one node for each note, with its intensity.
    The mouse, the computer keys and Hold mode write it. The sound under `keyboard.synth` mixes three
    oscillator layers, edited in the Sound drawer and saved as named presets. The Scope drawer shows
    the waveform, harmonics and Lissajous figure of the output."""

    title = "Synthesizer"

    def main(self, root):
        border = root.borderContainer(design="sidebar", datapath="keyboard", class_="synth-frame")
        self.sounds_drawer(border.contentPane(region="left", width=220, splitter=True, minSize=160, maxSize=360,
                                              drawer=True, drawer_label="Sounds", class_="sounds-drawer"))
        self.sound_drawer(border.contentPane(region="right", width=340, splitter=True, minSize=280, maxSize=520,
                                             drawer="close", drawer_label="Sound", class_="sound-drawer"))
        self.scope_drawer(border.contentPane(region="bottom", height=250, splitter=True, minSize=180, maxSize=480,
                                             drawer="close", drawer_label="Scope", class_="scope-drawer",
                                             datapath=".scope"))
        # The handlers only call the shared Logic (in 03-synthesizer.js), the same for the three languages.
        stage = border.contentPane(region="center", class_="stage", tabindex=0,
                                   connect_onkeydown="gramlot.logic.computerKey(this, event, true)",
                                   connect_onkeyup="gramlot.logic.computerKey(this, event, false)")
        pane = stage.div(class_="synth")
        header = pane.header(class_="synth-header")
        header.h1("Gramlot Synth")
        self.display(header.formlet(columns=5, class_="display"))
        self.controls(pane.div(class_="panel"))
        self.keyboard(pane.div(class_="keybed"), 48, 3)
        pane.p("Shift: hold · Z/X: octave", class_="keys-hint")
        pane.dataController(func="syncVoices", held="^.held", transpose="=.transpose", layers="=.synth.layers",
                            attack="=.synth.attack", release="=.synth.release",
                            cutoff="=.synth.cutoff", resonance="=.synth.resonance", volume="=.synth.volume",
                            stick="=.stick", vibratoRate="=.synth.vibratoRate", vibratoDepth="=.synth.vibratoDepth", balance="=.synth.balance")
        pane.dataController(func="updateSynth", cutoff="^.synth.cutoff", resonance="^.synth.resonance",
                            volume="^.synth.volume",
                            stick="^.stick", vibratoRate="^.synth.vibratoRate", vibratoDepth="^.synth.vibratoDepth", balance="^.synth.balance")
        pane.dataController(func="listPresets", _onStart=True)
        pane.dataController(func="selectSound", selection="^.librarySelection")
        pane.dataController(func="releaseAll", hold="^.hold", held="=.held")

    def display(self, readouts):
        """The current preset, the last note, its MIDI number, its intensity and the Hold state (Shift)."""
        readouts.div("^.preset", lbl="Sound", id="sound")
        readouts.div("^.note", lbl="Note", id="note")
        readouts.div("^.midi", lbl="MIDI", id="midi")
        readouts.div("^.intensity", lbl="Intensity", id="intensity")
        readouts.dataFormula(".holdText", "hold ? 'ON' : '–'", hold="^.hold", _init=True)
        readouts.div("^.holdText", lbl="Hold", id="hold")

    def sounds_drawer(self, drawer):
        """The sound library: factory sounds and the ones saved in this browser, with a search field."""
        drawer.h2("Sounds", class_="drawer-title")
        drawer.textbox(value="^.soundSearch", placeholder="Search", variant="search", id="sound-search", width="100%", live=True)
        drawer.tree(storepath=".library", selectedPath="^.librarySelection", labelAttribute="caption",
                    hideValues=True, searchText="^.soundSearch", selectedLabelClass="chosen-sound", id="sound-library")

    def controls(self, panel):
        """Keys, envelope, filter, vibrato and output, one module for each stage of the sound."""
        keys = self.module(panel, "Keys", 1)
        keys.knob(value="^.velocity", default=100, min=1, max=127, step=1, lbl="Key velocity", lbl_position="BC",
                  showValue=True, live=True)
        keys.knob(value="^.transpose", default=0, min=-2, max=2, step=1, lbl="Octave", lbl_position="BC",
                  showValue=True, live=True)
        synth = panel.div(datapath=".synth", class_="modules")
        envelope = self.module(synth, "Envelope", 1)
        envelope.knob(value="^.attack", default=10, min=0, max=2000, step=10, lbl="Attack ms", lbl_position="BC",
                      showValue=True, live=True)
        envelope.knob(value="^.release", default=400, min=0, max=3000, step=10, lbl="Release ms", lbl_position="BC",
                      showValue=True, live=True)
        filter_ = self.module(synth, "Filter", 1)
        filter_.knob(value="^.cutoff", default=2000, min=100, max=12000, step=50, lbl="Cutoff Hz", lbl_position="BC",
                     showValue=True, live=True)
        filter_.knob(value="^.resonance", default=1, min=0.1, max=20, step=0.1, lbl="Resonance", lbl_position="BC",
                     showValue=True, live=True)
        vibrato = self.module(synth, "Vibrato", 1)
        vibrato.knob(value="^.vibratoRate", default=5, min=0.5, max=12, step=0.5, lbl="Rate Hz", lbl_position="BC",
                     showValue=True, live=True)
        vibrato.knob(value="^.vibratoDepth", default=0, min=0, max=100, step=1, lbl="Depth ¢", lbl_position="BC",
                     showValue=True, live=True)
        output = self.module(synth, "Output", 1)
        output.knob(value="^.volume", default=70, min=0, max=100, step=1, lbl="Volume", lbl_position="BC",
                    showValue=True, live=True)
        output.knob(value="^.balance", default=0, min=-100, max=100, step=1, lbl="Balance", lbl_position="BC",
                    showValue=True, live=True)

        modulation = self.module(panel, "Joystick", 1)
        modulation.slider2d(point="^.stick", variant="joystick", lbl="X tremolo · Y vibrato", lbl_position="BC",
                            min=-100, max=100, step=1, curve="quadratic", returnSpeed=200, returnEasing="ease-out")

    def module(self, parent, title, columns):
        """A titled panel section with a formlet of `columns` knobs."""
        section = parent.section(class_="module")
        section.h2(title)
        knobs = section.formlet(columns=columns, class_="knobs")
        return knobs

    def sound_drawer(self, drawer):
        """The oscillator layers of the sound and the command that saves it under a name."""
        drawer.h2("Sound design", class_="drawer-title")
        for index, layer in enumerate(LAYERS):
            self.layer(drawer.section(class_="layer", datapath=f".synth.layers.{layer}"), index + 1)
        save = drawer.section(class_="layer")
        save.h3("Save sound")
        form = save.formlet(columns=1)
        form.textbox(value="^.presetName", lbl="Name", id="preset-name", width="100%")
        button = save.button("Save", id="save-preset", disabled="^.presetName:={} ? false : true")
        button.dataController(func="savePreset", name="=.presetName", sound="=.synth")

    def layer(self, section, number):
        """One oscillator: on/off, waveform, octave, detune and level."""
        head = section.div(class_="layer-head")
        head.h3(f"Oscillator {number}")
        head.checkbox(value="^.on", default=number == 1, mode="switch", aria_label=f"Oscillator {number} on")
        # A toolbar of waveform icons: the checked command shows the theme selection background.
        waves = section.menu(presentation="bar", labelPosition="tooltip", icon_size=28, icon_color="#ff8a1f",
                             aria_label="Waveform", class_="waveforms", width="100%")
        for index, (value, caption, path) in enumerate(WAVEFORMS):
            # Flexible spacers between the icons spread them over the whole width.
            if index:
                waves.spacer(flex=1)
            waves.menuline(caption=caption, icon=wave_icon(path), checked=f"^.waveform:={{}} === '{value}'",
                           action=f"this.SET('.waveform', '{value}')")
        knobs = section.formlet(columns=3, class_="knobs")
        knobs.knob(value="^.octave", default=0, min=-2, max=2, step=1, lbl="Octave", lbl_position="BC",
                   showValue=True, live=True)
        knobs.knob(value="^.detune", default=0, min=-50, max=50, step=1, lbl="Detune ¢", lbl_position="BC",
                   showValue=True, live=True)
        knobs.knob(value="^.level", default=70, min=0, max=100, step=1, lbl="Level", lbl_position="BC",
                   showValue=True, live=True)

    def scope_drawer(self, drawer):
        """The waveform and harmonics charts of the output, with the chartView of the microphone example."""
        scopes = drawer.div(class_="scopes")
        self.signal_chart(scopes.section(class_="scope", datapath=".waveform"), "Waveform", "milliseconds",
                          "amplitude", -1, 1, "line")
        self.signal_chart(scopes.section(class_="scope", datapath=".harmonics"), "Harmonics", "harmonic",
                          "level", 0, 1, "bar")
        self.lissajous(scopes.section(class_="scope", datapath=".lissajous"))

    def lissajous(self, pane):
        """The output against itself a quarter period later: a sine draws a circle, other waveforms their own figure.
        The polyline reads its points from `.points`, written by the Logic."""
        pane.h2("Lissajous")
        plot = pane.svg(viewBox="-1.1 -1.1 2.2 2.2", class_="lissajous-plot", role="img", aria_label="Lissajous figure")
        plot.line(x1=-1, y1=0, x2=1, y2=0, class_="lissajous-axis")
        plot.line(x1=0, y1=-1, x2=0, y2=1, class_="lissajous-axis")
        plot.polyline(points="^.points", class_="lissajous-trace")

    def signal_chart(self, pane, title, coordinate, measure, minimum, maximum, chart_type):
        """A chart of `.samples`: a line for the waveform, bars for the harmonics.
        The shared Data file sets `.options` and the initial waveform `.step`."""
        pane.h2(title)
        # uPlot draws lines only: the harmonic bars use ECharts.
        bar = chart_type == "bar"
        pane.chartView(storepath=".samples", rowMode="samples", engine="echarts" if bar else "uplot",
                       chartType=chart_type, captionField=coordinate, valueFields=measure,
                       sampleStart=1 if bar else 0, sampleStep=1 if bar else "^.step", sampleMin=minimum,
                       sampleMax=maximum, seriesOptions="^.options", legend=False, axes=False, height="160px")

    def keyboard(self, pane, first, octaves):
        """Draws `octaves` octaves plus a final C, starting at the MIDI note `first`.
        `data-midi` and `.held` name the screen key; the sounding pitch adds the Octave transpose."""
        white_count = octaves * 7 + 1
        drawing = pane.svg(viewBox=f"0 0 {white_count * WHITE_WIDTH} {WHITE_HEIGHT}",
                           class_="keyboard", role="img", aria_label="Keyboard",
                           connect_onpointerdown="gramlot.logic.keyboardPress(this, event)",
                           connect_onpointermove="gramlot.logic.keyboardGlide(this, event)",
                           connect_onpointerup="gramlot.logic.keyboardRelease(this)",
                           connect_onpointerleave="gramlot.logic.keyboardRelease(this)")
        defs = drawing.defs()
        white = defs.linearGradient(id="white-key", x1=0, y1=0, x2=0, y2=1)
        white.stop(offset="0%", stop_color="#f4f4f0")
        white.stop(offset="88%", stop_color="#ffffff")
        white.stop(offset="100%", stop_color="#d8d8d2")
        black = defs.linearGradient(id="black-key", x1=0, y1=0, x2=0, y2=1)
        black.stop(offset="0%", stop_color="#1a1a1a")
        black.stop(offset="85%", stop_color="#3a3a3a")
        black.stop(offset="100%", stop_color="#111111")
        whites = drawing.g(class_="whites")
        blacks = drawing.g(class_="blacks")
        x = 0
        for midi in range(first, first + octaves * 12 + 1):
            name = NOTE_NAMES[midi % 12] + str(midi // 12 - 1)
            if "#" in name:
                blacks.rect(id=f"key-{name}", class_=f"^.held.n{midi}:={{}} ? 'key black on' : 'key black'",
                            data_midi=midi, x=x - BLACK_WIDTH // 2, y=-4, width=BLACK_WIDTH, height=BLACK_HEIGHT, rx=3)
            else:
                whites.rect(id=f"key-{name}", class_=f"^.held.n{midi}:={{}} ? 'key white on' : 'key white'",
                            data_midi=midi, x=x + 1, y=-4, width=WHITE_WIDTH - 2, height=WHITE_HEIGHT, rx=5)
                if name.startswith("C"):
                    # The C label follows the Octave transpose.
                    octave = midi // 12 - 1
                    pane.dataFormula(f".labels.c{octave}", f"'C' + ({octave} + (transpose ?? 0))",
                                     transpose="^.transpose", _init=True)
                    whites.text(f"^.labels.c{octave}", class_="key-label", x=x + WHITE_WIDTH // 2,
                                y=WHITE_HEIGHT - 14, text_anchor="middle")
                x += WHITE_WIDTH
