# Systemmonitor

> **Was Sie lernen**
>
> Ein kleiner Server-Interval sendet einen Puls in Data. Ein normaler dataController besucht
> einen Handler in einer festen zirkulären Liste. Der Handler gibt einen Bag zurück; der Controller
> schreibt das Ergebnis in Data und WebSocket-Bindings aktualisieren die Views.

## Probieren Sie es aus

Unter Node oder Bun benötigt dieses Beispiel das optionale Paket `systeminformation`. Installieren Sie es auf dem Server mit `npm install systeminformation@latest` oder `bun add systeminformation@latest` und starten Sie die Galerie neu. Das Paket wird erst bei der ersten Messung geladen. Fehlt es, zeigt die Seite einen Installationshinweis an.

CPU-Kerne, Speicher, Prozesse und Netzwerkaktivität starten offen. Verschieben, ändern Sie die Größe oder maximieren Sie ihre Fenster. **Panel hinzufügen** öffnet die anderen Views. **Stopp** deaktiviert Messwerte; **Abspielen** aktiviert sie wieder. Schließen Sie ein Fenster, um dessen Messwerte zu stoppen, es sei denn, ein anderes offenes Fenster benötigt denselben Handler.

Jedes Fenster verwendet `constrainTo` mit der Source-Referenz des Arbeitsbereichs unterhalb der Steuerelemente. Prozentsätze beziehen sich auf den Arbeitsbereich, daher teilen sich die ersten vier Panels den verfügbaren Platz, und das Maximieren eines Panels hinterlässt die Sampling-Steuerelemente zugänglich.

**Tick alle** ist das Intervall zwischen Positionen in der Liste, nicht ein ganzer Scan. Die Liste wird einmal erstellt und nie gekürzt, wenn Panels geschlossen werden. Jeder Tick rückt eine Position vor, einschließlich übersprungener Positionen; nach der letzten kehrt er zur ersten zurück. Ein inaktives Panel führt nicht dazu, dass der nächste Handler im selben Tick ausgeführt wird.

## Lesen Sie die drei Klassen

`Page`, `PageStore` und `PsutilHandler` erscheinen nacheinander in diesem Modul. Es gibt keinen separaten Kollektor, der im Code-Bereich verborgen ist.

- `Page` setzt sich aus gemeinsamen schwebenden Panes, Diagrammen, Gittern und der Symbolleiste zusammen. Sein
  `readings` Mapping gibt an, welche Messfamilien jedes Panel benötigt.
- `PageStore.main()` konstruiert die eindeutige Handler-Liste und deklariert den Controller
  beobachtend `clock.tick`. `clock.index` zeichnet die nächste Position in Data auf.
- `PsutilHandler` stellt die `psutil_*` Methoden bereit. Jede Methode sammelt eine Familie
  und gibt einen neuen Bag zurück. Sie schreibt nicht in die Data der Seite.

## Folgen Sie einem Tick

```text
example's asyncio interval → clock.tick → dataController
  → next position in the circular list
  → running and a related panel open?
  → handler returns Bag → controller updates metrics
  → WebSocket deltas → chartView / frameGrid
```

Das Intervall ist die Aufgabe von `on_startup`der Hook von `PageStore` für Arbeiten, die so lange andauern wie die Seite. Der Server startet die Aufgabe in seiner Event-Schleife nach
`main(root)`. Der Server bricht die Aufgabe ab, wenn die Seite geschlossen wird.
`asyncio.sleep()` gibt der Event-Schleife Zeit zwischen Ticks. Der normale Controller wird synchron ausgeführt, wenn `clock.tick` sich ändert. Es gibt keine `_timing` Unterstützung oder Timer-Service in der Kern- oder Server-Integration und kein Browser-Polling oder Sample-Bestätigung.

Die Aufgabe schreibt Data mit `await self.run_sync(...)`. Der Server führt diese Funktion auf demselben Pfad und unter demselben Lock wie Controller- und Binder-Änderungen aus. Daher ändern der Timer und ein Binder niemals gleichzeitig die Daten der Seite.

Die Aufgabe benötigt eine Event-Loop, die die Anfrage überlebt. Uvicorn und Kajenn haben diese Loop. Flask und Django weigern sich, diese Lektion zu öffnen, mit dem Fehler „PageStore.on_startup benötigt eine Event-Loop, die die Anfrage überlebt“.

`control` enthält Ausführung, Intervall, Verlaufsfenster, Prozesslimit und Panel-Status.
`metrics` enthält die resultierenden Zeilen und Status. `clock` enthält den Puls und Cursor. Ein fehlgeschlagener Reader schreibt `error` und setzt Ausführung auf false. Play nimmt den Ring wieder auf. Ein übersprungener Rate-Reader verwirft seine Baseline, sodass ein erneutes Öffnen kein veraltetes Intervall wiederverwendet.

## Bags und Bindings

Der Browser verwendet `datapath='monitor'` und relative Bindings. Leere Chart-/Grid-Bags existieren vor dem ersten asynchronen Server-Snapshot, da Grids ihren Store benötigen, wenn sie sich anfügen. Nachfolgende Data-Änderungen kommen über `dataBinder`.

Der Controller wendet nur die zurückgegebene Family an. History-Punkte werden angefügt und gekürzt, anstatt alle Metriken zu ersetzen. Festplattenkapazität liest eine Einbindung pro Nutzungs-Tick und behält die anderen Einbindungen bei; ein Partitionslisten-Tick entfernt verschwundene Einbindungen. Gemeinsame Reader kommen einmal im Ring vor, auch wenn zwei Panels sie verwenden.

## Verstehen Sie die Messungen

Eine Family kann mehrere OS-Aufrufe beinhalten: `process_iter` scannt alle Prozesse und ist teurer als ein Speicher-Lesevorgang. Die Loop ergibt sich zwischen Ticks, kann aber einen synchronen psutil-Lesevorgang nicht unterbrechen. CPU- und I/O-Raten verwenden die monotone verstrichene Zeit jeder Family; erste Lesevorgänge und Zähler-Zurückstellungen sind unbekannt, nicht falsche Nullen. Process-CPU-Baselines verwenden PID plus Erstellungszeit. Process-CPU 100% bedeutet einen Core.

Verläufe behalten 1, 5 oder 15 Minuten, begrenzt auf 1.801 Punkte pro Serie. RAM und Swap werden separat gelesen, daher kombiniert ihr Chart die neuesten verfügbaren Werte. RAM ist
`total - available`; Process RSS kann gemeinsame Seiten mehrfach zählen. Netzwerk-Summen beinhalten Loopback. Einbindungskapazitäten werden nicht summiert. Globale Verbindungen werden nicht gelesen.

## Lokal ausführen

Installieren Sie `gramlot-examples[system-monitor]` und verwenden Sie den lokalen Python-Monitor-Launcher mit aktiviertem WebSocket. Die Seite läuft auf den Uvicorn- und Kajenn-Servern. Sie misst die Server-Maschine, nicht den Browser. Erfassungszeit schließt Transport und Rendering aus. Schließen Sie die Seite, um ihr Intervall zu stornieren.
