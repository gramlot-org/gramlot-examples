# Frame-Regionen und Befehle

`framePane` verwendet erneut `borderContainer` Layout und stellt bereit `top`, `bottom`, `left`,
`right`und `center`. Der erste Zugriff erstellt einen echten `contentPane` Source-Knoten; weitere Zugriffe geben ihn zurück. Eine ungenutzte Region verbraucht keinen Platz. Regionen akzeptieren gewöhnliche Inhalte und erstellen nicht automatisch ein Menü.

| Region | Beispielinhalte |
| --- | --- |
| oben | Zwei unabhängige horizontale Balken, vertikal gestapelt |
| links | Zwei vertikale Balken in angrenzenden Spalten |
| rechts | Gewöhnlicher erklärender Inhalt |
| unten | Ein weiterer horizontaler Balken |
| Mitte | Der Dokumentempfänger und ein verschachtelter Frame |

```python
frame = root.framePane(height="520px")
frame.top.menu(presentation="bar").menuline("documenti:save")
editor = frame.center.contentPane(
    frameTarget=True, node_label="editor", selfsubscribe_save="receive")
```

Genau ein zentraler Inhaltsknoten ist gekennzeichnet `frameTarget=True`. Ein Befehl sucht nach seinem nächsten Frame und veröffentlicht zu diesem Knoten. Ein fehlender oder doppelter Empfänger verhindert die Übermittlung mit einer Diagnose; es gibt kein Fallback zu einem äußeren Frame.

Klicken Sie auf Top, Left oder Bottom und vergleichen Sie den angezeigten Sender und das Ziel. Klicken Sie dann auf Inner Save: nur das innere Ergebnis ändert sich. Der äußere Empfänger bleibt unterschiedlich, obwohl er den verschachtelten Frame enthält. Shift+Klick ändert die erfasste Modifiziertaste.

Die lokale Nachricht hat genau fünf Felder: `sender`, `target`, `command`,
`parameters`und `modifiers`. Sender und Ziel sind Live-Source-Knoten; Parameter und Modifiziertasten werden bei der Aktivierung erfasst. Keine DOM-Abfrage oder seitenglobale Nachrichtenbus wird durch das Beispiel hinzugefügt. Fensterleisten, Ziehen, Größenänderung und Modalität gehören zum späteren Dialog-/Floating-Inkrement, nicht zu diesem Frame-Vertrag.

## Lesen Sie die Komposition

`main` deklariert den äußeren Frame und seinen zentralen Empfänger. `region_tools` füllt die umgebenden Regionen; `nested_frame` gibt seinen inneren Befehlen einen separaten Empfänger. Vergleichen Sie das gemeldete Ziel nach dem Klicken auf einen äußeren Befehl und dann Inner Save.
