# Synthesizer

> **Was du lernst**
>
> Baue ein Instrument aus Data: die Tastatur schreibt die gehaltenen Noten, Regler schreiben die Sound-
> parameter, und ein Logic-Modul verwandelt diese Werte in Web Audio. Schubladen, ein Baum und
> zwei Diagramme vervollständigen den Arbeitsbereich.

## Probiere es

Klicke eine Taste. Die vertikale Position bestimmt die Lautstärke: oben ist leise und unten laut. Halte die Taste und bewege dich auf und ab, um die Lautstärke der erklingenden Note zu ändern. Ziehe über die Tasten, um ein Glissando zu spielen.

Klicke den Synthesizer einmal an, um ihm den Tastaturfokus zu geben. Dann spielst du mit den Computertasten:
`A S D F G H J K L ;` sind die weißen Tasten ab C4, und `W E T Y U O P` sind die schwarzen Tasten. Mehrere Tasten erklingen zusammen. Halte Shift, um die Noten erklingen zu lassen: Shift loslassen gibt sie frei. Z und X transponieren die ganze Tastatur eine Oktave nach unten oder oben.

Im Python- oder JavaScript-Beispiel halte **A** während du den **Joystick**.
Bewege dich nach links oder rechts für Tremolo (pulsierendes Volumen), oben oder unten für zusätzliches Vibrato (pulsierendes Pitch) oder diagonal für beides. **Rate Hz** steuert beide Effekte. Lasse den Joystick los, während du die Note hältst, um den ursprünglichen Sound zurückzuhören.

Wähle einen Sound in der **Sounds** Schublade auf der linken Seite. Öffne **Sound** auf der rechten Seite, um drei Oszillatoren zu kombinieren, und speichere dann das Ergebnis: es erscheint unter Meine Sounds. Öffne **Scope** unten, um die Wellenform, die Harmonischen und die Lissajous-Figur des Ausgangs zu sehen.

## Data steuert den Sound

Der Hauptcontainer hat `datapath="keyboard"`. Alle Pfade unten sind relativ dazu.

- `.held` enthält einen Knoten für jede gehaltene Note, zum Beispiel `n60` für die Bildschirmtaste C4. Sein Wert
  ist die Intensität, von 1 bis 127. Die Maus, die Computertasten und Shift schreiben diesen Branch.
- `.synth` enthält den Sound: Hüllkurve, Filter, Vibrato, Volumen, Balance und die drei Layer unter
  `.synth.layers`. Die Regler und die Oszillatorfelder binden an diese Werte.
- `.stick` hält die Live-Joystick-Position außerhalb des gespeicherten Sounds. Das Native
  `slider2d(point="^.stick", variant="joystick")` schreibt beide Koordinaten in einem Bag.
  Die quadratische Kurve ermöglicht genaue Kontrolle nahe der Mitte. Halbe Wegstrecke erzeugt
  25 % Tremolo auf X oder 25 zusätzliche Cents auf Y. Beide Richtungen nutzen die gleiche Tiefe.
  Bei Loslassen `returnSpeed=200` und `returnEasing="ease-out"` bringen beide Achsen auf Null.
- `.transpose` ist der Octave-Regler, von −2 bis +2.

Die Tasten leuchten durch ihr `class` Attribut: `^.held.n60:={} ? 'key white on' : 'key white'`. Kein Handler ändert die DOM-Klassen.

## Ein Logic für drei Seiten

Die Seiten für Python und JavaScript enthalten den Joystick. Die Rust-Seite verwendet nur die Regler. Alle drei verwenden die Browser-Logik in `03-synthesizer_aux.js`.

Die Taste- und Maushandler sind eine Zeile und rufen eine Logic-Methode auf, zum Beispiel
`connect_onpointerdown="gramlot.logic.keyboardPress(this, event)"`. `this` ist der Source-Knoten, daher schreibt die Methode Data mit relativen Pfaden. `keyboardPress`, `keyboardGlide` und `keyboardRelease` verarbeiten die Maus; `computerKey` verarbeitet die Computertasten, Shift und die Oktave.

Die Controller benennen die anderen Methoden mit `func`:

- `syncVoices` wird ausgeführt, wenn `.held` sich ändert. Es startet eine Stimme für jede neue Note und gibt die
  Stimmen frei, deren Note den Zweig verlassen hat. Eine geänderte Intensität auf einer erklingenden Note bewegt ihren Gain in
  etwa 15 ms.
- `updateSynth` wird ausgeführt, wenn ein Sound-Regler oder der Joystick bewegt wird. Es ändert die gemeinsamen Audio-
  Knoten, auch während Noten erklingen.
- `listPresets`, `selectSound` und `savePreset` verwalten die Sound-Bibliothek.

`=` liest einen Wert, ohne ihn zu einem Trigger zu machen. `syncVoices` wird daher nur für Notenwechsel ausgeführt und liest den aktuellen Sound, wenn eine Stimme startet.

## Der Audio-Graph

Jede Stimme mischt ihre aktiven Layer in eine Hüllkurve. Alle Stimmen durchlaufen dann einen Tiefpassfilter, die Lautstärke, eine Stereo-Balance, einen Kompressor und einen Analysator. Ein Tieffrequenz-Oszillator treibt sowohl die Verstimmung jeder Stimme als auch den Lautstärkegain an. Bei vollem Tremolo schwingt der Gain von Stille zur ausgewählten Lautstärke. Bei vollem Vibrato addiert der Joystick 100 Cent zur Regler-Einstellung. Der Kompressor hält einen Akkord unter Verzerrung.

Browser starten Audio nur innerhalb einer Benutzergeste. Die Handler-Methoden rufen `unlockAudio()` zuerst auf: Es erstellt den Audio-Kontext und setzt ihn fort, wenn er unterbrochen ist.

## Sound-Bibliothek

Die **Sounds** Schublade ist eine `tree` auf `.library`. `buildLibrary` schreibt einen Zweig für jede Fabrik-Kategorie und einen Zweig „Meine Sounds“ für die in diesem Browser gespeicherten Sounds. Der ausgewählte Pfad kommt an in
`.librarySelection`. `selectSound` schreibt jeden Wert dieses Sounds unter `.synth`, und die Widgets folgen ihren Bindungen. Gespeicherte Sounds bleiben im Browser-Speicher dieser Website.

## Bereiche

Die Scope-Schublade folgt der zuletzt gespielten Note. `watchScope` liest den Analysator höchstens alle 50 ms, während eine Note erklingt, und schreibt zwei Arrays.

- **Wellenform** zeigt die neuesten drei Perioden der Note. Das Fenster beginnt dort, wo das Signal
  die Null aufwärts kreuzt, daher bleibt die Form stabil. Ein Sinus-Oszillator zeigt einen Sinus; Saw zeigt eine
  Sägezahnwelle; zwei verstimmte Oszillatoren zeigen den Beat.
- **Harmonische** zeigt Harmonische 1 bis 16 der Note, relativ zur stärksten. Ein Sinus hat einen
  Balken. Eine Sägezahnwelle hat alle Harmonischen mit dem Pegel 1/n. Eine Rechteckwelle hat nur die ungeraden Harmonischen.
  Drehen Sie die Cutoff-Frequenz herunter, um zu sehen, wie der Filter die oberen Balken entfernt.
- **Lissajous** zeichnet die Ausgabe auf der X-Achse gegen dieselbe Ausgabe eine Viertelperiode später auf der Y-Achse. Eine Sinuswelle
  zeichnet einen Kreis; jede andere Wellenform zeichnet ihre eigene Figur. Zwei verstimmte Oszillatoren lassen die
  Figur langsam rotieren, und Vibrato lässt sie atmen. Die SVG `polyline` bindet `points` an
  `.scope.lissajous.points`: Die Logic schreibt die Punkte und kein Handler zeichnet auf dem DOM.

Die drei Bereiche verwenden den höchsten Peak der aktuellen Note als ihre Skala. Sie schrumpfen beim Release und kehren in der Stille zu 0 zurück.

Die Wellenform verwendet das uPlot-Liniendiagramm aus dem Mikrofon-Beispiel. uPlot zeichnet nur Linien, daher verwenden die Harmonischen das ECharts-Balkendiagramm. Die gemeinsame Data-Datei legt die Serienoptionen und den initialen Wellenformschritt für alle drei Server fest.
