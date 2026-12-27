# Mikrofonanalyse

> **Was du lernst**
>
> Verbinde eine Live-Browser-Datenquelle mit freigegebenen Diagrammen: der Audio-Analysator schreibt
> Wellenform und Spektrum als numerische Arrays in Data, und die Diagramme beobachten diese Werte.

## Probier es aus

Drücke **Wiedergabe** und gewähre Mikrofonzugriff. Sprich oder mache einen Ton: die Wellenform zeigt die Amplitude über die Zeit an, während das Spektrum die Energie nach Frequenz anzeigt. Drücke **Stopp** um das Mikrofon freizugeben. HTTPS oder localhost ist erforderlich.

## Folge dem Code

`main()` deklariert die Steuerelemente und Diagrammbereiche. `audioAnalyser` verwaltet die Mikrofonerfassung und veröffentlicht ihre Ausgaben durch Bindungen. Die Diagramme lesen die gleichen Data-Pfade; das Beispiel zeichnet Samples nicht mit Anwendungs-DOM-Code.

Die FFT-Größe steuert das Analysefenster und die Frequenzauflösung. Die Aktualisierungsrate steuert, wie oft Samples die Diagramme erreichen. Die dB-Skala ist relativ zum digitalen Signal, nicht kalibriert auf Schalldruckpegel. Die Mikrofonverarbeitung im Browser kann die Messungen beeinflussen.

## Datenschutz und Lebenszyklus

Die Erfassung beginnt erst nach der Wiedergabe. Audio bleibt im Browser: dieses Beispiel nimmt es weder auf noch lädt es hoch. Stopp gibt die Erfassung frei. Die Mikrofonberechtigung und verfügbaren Geräte hängen vom Browser und Betriebssystem ab.

## Lies neben dem Live-Beispiel

Ziehe die Registerkartenbeschriftung Beispiel, Erklärung oder Code aus dem Streifen, um schwebende Bereiche nebeneinander anzuordnen. Schließe ein schwebendes Fenster, um sein Bedienfeld zur Registerkarte zurückzugeben.

## Ein Knoten pro Snapshot

Jede Ausgabe ist ein Data-Knoten mit einem Array. Bei FFT-Größe 1024 enthält Wellenform 1024 Zahlen und Spektrum 512; dies sind nicht 1536 Bag-Knoten. Jeder Frame ersetzt die Arrays und aktiviert die vorhandenen Bindungen. Diagramme behalten ihre Komponenten- und Renderer-Instanzen. Ein leeres Array bedeutet noch keine Samples.

`signal_chart()` verwendet die gleiche Deklaration für beide Diagramme. `rowMode="samples"`
wählt die gemeinsame Array-Eingabe aus. X ist der Sample-Index multipliziert mit `sampleStep`: 1000 / Sample-Rate ergibt Millisekunden; Sample-Rate / FFT-Größe ergibt Hertz. Die Formeln laufen vor dem Rendern aus (`_init=True`), mit einem Schritt von 1, bis die Erfassung eine Abtastrate liefert. Die gemeinsame Datei „Data“ legt den anfänglichen angehaltenen Zustand, die Spektrumgrenze und die Serienoptionen für alle drei Server fest. Bis der Analysator seinen ersten Frame veröffentlicht, zeigen die Diagramme „Keine Daten zum Anzeigen“. Spektrumwerte unter der konfigurierten Grenze, einschließlich Stille, werden zu −100 dB. Serienoptionen bleiben ein kleiner Konfigurationsbeutel (Bag), getrennt von Beispielen. Das Beispiel verwendet `chartView` direkt: Der zeilenbasierte ChartPane-Konfigurator ist auf diese Signalmomentaufnahmen nicht anwendbar.

## Stabile Achsen

Die Wellenformamplitude bleibt zwischen -1 und +1; das Spektrum bleibt zwischen „minimumDb“ und 0 dB. Ruhige und laute Momentaufnahmen bleiben daher visuell vergleichbar.
`sampleMin` und `sampleMax` Diese Bereiche in der gemeinsamen Diagrammkomponente fest. Die horizontale Ausdehnung ändert sich nur mit der FFT-Größe oder Abtastrate, niemals mit der Signalverstärkung.


## Der Kontext macht den Block wiederverwendbar

Der Hauptcontainer hat `datapath="audio"`. Seine Steuerelemente und der Analysator verwenden relative Bindungen, z. B. `^.running` und `^.waveform.samples`. Jedes Diagramm erhält einen Container mit eigenem relativem Datenpfad: `.waveform` oder `.spectrum`. Innerhalb von
`signal_chart`ändern sich die Namen nie: `.samples`, `^.step` und `^.options`. Das Verschieben des Containers verschiebt seinen Datenkontext; der Helfer konstruiert keine Pfade oder kennt den Namen seiner Instanz. Die Beispielarrays befinden sich daher in
`audio.waveform.samples` und `audio.spectrum.samples`.

Die zwei numerischen Selektoren verwenden das gleiche Muster: `.fftSize` und `.frameRate` sind Instanzkontexte; `number_choice` liest `.choice` und berechnet `.value`.
