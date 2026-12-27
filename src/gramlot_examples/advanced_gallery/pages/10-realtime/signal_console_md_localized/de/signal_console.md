# Signal fernbedienen

Ändern **Eine Frequenz** hier und beobachten Sie die Frequenz und das Diagramm im Labor darunter. Wählen Sie **Multiplizieren** und vergleichen Sie den gemeldeten Peak mit dem gemischten Signal. Die Konsole beginnt bei 5 Hz, Nullphase für B und Subtraktion, sodass die erste Verbindung sichtbar ist.

## Funktionsweise

Die Konsole und das eingebettete Labor sind zwei Gramlot-Seiten. Jede hat ihre eigenen Daten. Der iframe kopiert vier explizite Pfade von der Konsole, wenn er sich verbindet und wann immer sie sich ändern.

- `lab.a.params.frequency` legt die erste Frequenz fest.
- `lab.b.params.phase` legt die zweite Phase fest.
- `lab.mix.operation` wählt die Berechnung aus.
- `lab.running` startet oder pausiert die Animation.

Diese Eingaben werden in eine Richtung übertragen. Eine lokale Bearbeitung im Labor bleibt lokal, bis die Konsole eine weitere Änderung an diesem Pfad sendet. Der Rückkanal ist ein separater `dataSubscriber` der kopiert `lab.result.peak` aus dem iframe in `lab.readback` auf dieser Seite. Die Konsole empfängt den Peak, ohne Sample-Arrays zu empfangen.
