# Daten mit dataRemote abrufen

**Probieren Sie es aus:** Vergleichen Sie das Live-Menü mit „Aktuellen Wert lesen“. Das Ändern der Tabelle aktualisiert die gebundene Ansicht; die explizite Momentaufnahme bleibt unverändert, bis Sie erneut lesen.

Ein Menü wird geladen, wenn sein Data-Pfad gelesen wird. Sie erfahren, wie `dataRemote` liefert Werte bei Bedarf. Die Schaltfläche „Lesen“ kopiert den Wert, den das Lesen zurückgibt. Nach Ablauf des fünf-Sekunden-Cache wird der nächste Lesevorgang erneut aufgerufen; allein der Ablauf verursacht keinen Aufruf.

**Verwendet:** Datenbindung und einen endpunktgestützten Resolver. Ein speicherinternes Beispiel, keine Datenbankdienstleistung.

<details>
<summary>Weitere Details</summary>

**Ziel:** Unterscheiden Sie die Resolver-Installation, das erste Lesen, die Antwort und die spätere Aktualisierung.

**Vor dieser Lektion:** [c09 · Endpoint](../01-server_calls/01-endpoint.md), [c10 · Aufruf bei Änderung](../01-server_calls/02-call_on_change.md), [c13 · Zwischengespeichertes Remote](02-cached_remote.md).

## Lesen Sie die Seite

`dataRemote` installiert einen Resolver unter `.menu`. Die Installation allein sendet keinen Aufruf: Der Aufruf erfolgt, wenn der Pfad gelesen wird, und der `^.menu` liest ihn zu Beginn.

```python
pane.dataRemote(".menu", "load_menu", cacheTime=5, table="^.table")
```

`sync` ist standardmäßig wahr, wie im Legacy-System. Beim HTTP wartet das Lesen dann: Ein synchroner Request gibt die Antwort zurück, und der Wert wird am Pfad gespeichert, ohne ihn den Nutzern anzukündigen, da der Leser ihn bereits hat. Die Seite wird blockiert, bis die Antwort ankommt, und Browser missbilligen die synchrone Anfrage im Haupt-Thread. In einem serverless Worker oder mit `sync=False`wartet ein Lesen nie: Es gibt den gespeicherten Wert zurück (null vor dem ersten Aufruf), startet den Aufruf, und die Antwort wird am Pfad geschrieben und den `^` Nutzern angekündigt. Die Schaltfläche „Aktuellen Wert lesen“ ruft die benannte Logik auf: `node.GET('.menu')` liest den Pfad und `node.SET('.read_value', ...)` zeigt diese Momentaufnahme an. Eine spätere Antwort aktualisiert Menu; sie ändert eine bereits kopierte Momentaufnahme nicht rückwirkend. Lesen Sie `readMenu` im **logic.js** Tab der Galerie (die Logic-Klasse aus `03-data_remote.js`) neben der Python-Quelle.

Python erstellt Source auf dem Server; sein JavaScript-Gegenstück erstellt es auf Node/Bun oder in einem Standalone Worker. Endpoint-/Fragment-Methoden führen dort auch aus; Bindungen und beliebige Logik führen im Browser aus. Ein Worker ist kein privater Server.

## Probieren Sie es aus und prognostizieren Sie das Ergebnis

1. Beim Öffnen liest der Absatz und zeigt dann „Soup, Risotto, Fish“ an. Die Lesemomentaufnahme ist leer, bis Sie die Schaltfläche drücken.
2. Drücken Sie „Aktuellen Wert lesen“ innerhalb von fünf Sekunden nach dem Laden: Die Momentaufnahme zeigt das gespeicherte Menü; es ist kein zusätzlicher Aufruf erforderlich.
3. Getränke auswählen: Da der alte Resolver bereits aufgerufen wurde, ruft sein Ersatz sofort asynchron auf, und Menü wird zu „Wasser, Limonade, Kaffee“. Der frühere Snapshot bleibt unverändert, bis erneut explizit gelesen wird.

## Ändern Sie es und überprüfen Sie selbst

Um zu isolieren **Installation aus der ersten Lesung**, temporär entfernen `result.p("^.menu", id="menu")` Deklaration in Ihrer bearbeitbaren Kopie. Behalten Sie den Button und `.read_value` Anzeige.

**Antwort:** Opening installiert den Resolver, ruft ihn aber nicht auf `load_menu`. Bei HTTP ruft der erste Button-Druck synchron auf und zeigt das geladene Menü sofort an. In einem Worker oder mit `sync=False`, gibt es den aktuellen leeren Wert zurück und startet einen Aufruf, und ein zweiter Druck nach der Antwort zeigt das Menü an. Es wurde kein explizites Fetch oder Await zur Seite hinzugefügt.

## Dasselbe Beispiel über Phasen hinweg

0.2.14's `dataRpc` löst explizit eine Page-Berechnung aus und platziert ihr Ergebnis in Data. In 0.2.16 kann ein Lesen eines deklarierten Data-Pfads diese Ladung über einen Resolver besitzen: Sie erstellen nicht mehr die Koordination „wenn absent oder abgelaufen, rufen auf und speichern“. Die Endpoint-Methode bleibt dieselbe Art von Page-Methode.

Dies ist eine Variation von Server-gestützten Data, kein automatischer Ersatz für jeden RPC. Wählen Sie dataRpc für eine Befehls-Action/Error-Callback, remote für Source-Inhalte und dataRemote für Lese-gesteuerte Werte. Die erweiterten Übungen ändern diese selbe Menü-Seite, anstatt ein paralleles Request/State-System einzuführen.

## Erweiterte Praxis

Starten Sie jeden Versuch von einem Reload aus und inspizieren Sie nur `load_menu` Aufrufe im Netzwerk auf HTTP. In einer Worker-Umgebung sind die entsprechenden Aufrufe Nachrichten.

- **Ablauf dann Lesung (5).** Warten Sie auf die erste Antwort, dann warten Sie mehr als fünf Sekunden, ohne etwas zu ändern. Es wird kein Timer-gesteuerter Aufruf erwartet. Drücken Sie „Aktuellen Wert lesen“: Bei HTTP ruft es synchron auf und zeigt den neuen Wert an; mit `sync=False`, oder in einem Worker, zeigt es sofort den alten Wert an und startet eine Aktualisierung. Lesen Sie erneut innerhalb des Cache-Fensters: Es wird kein zusätzlicher Aufruf benötigt. Mit `sync=False`, lesen Sie zweimal, während eine absichtlich verzögerte Antwort ausstehend ist: Es ist nur ein Aufruf in Flug.
- **Null (0).** In der Variante ohne automatischen Consumer aus der obigen Übung ändern Sie `cacheTime=5` auf 0. Bei HTTP ruft jeder Klick synchron auf und zeigt das frische Ergebnis an. Mit `sync=False`, der erste Klick startet einen Aufruf und gibt leer zurück; nach dessen Abschluss zeigt der nächste Klick das vorherige Ergebnis **und startet einen weiteren Aufruf**. Writes ohne Cache senden kein Data-Ereignis aus, daher würde ein dauerhaft gebundener Menu-Absatz die abgeschlossene Antwort nicht ankündigen; verwechseln Sie das nicht mit fehlgeschlagenem Transport.
- **Once (`None`, JS `null`, oder negativ).** Wiederholte Lesevorgänge: ein Aufruf pro installiertem Resolver. Table nach dessen Aufruf ändern: das reaktive Argument ersetzt den Resolver, der sofort aufgerufen wird; „once“ ist nicht für immer über alle Parameterkombinationen hinweg.
- **Fehler.** Ändern Sie den verfassten Wert der Option Drinks in einen fehlenden Schlüssel, laden Sie neu, laden Sie zuerst Dishes, wählen Sie es dann aus. Erwarten Sie einen Konsolenfehler, während das letzte erfolgreiche Menü bestehen bleibt. Stellen Sie die Option wieder her. Kein benutzerdefinierter Fehler-Callback wird erfunden.
- **Bedingung und Lebensdauer.** Fügen Sie in einer bearbeitbaren Kopie ein aktiviertes Kontrollkästchen mit `value="^.enabled", default=True` und `enabled="^.enabled", _if="enabled"`hinzu. Das Deaktivieren entfernt den Resolver und behält den letzten Wert bei; ein bereits laufender Aufruf wird nicht storniert und schreibt weiterhin seinen eigenen Wert. Das erneute Aktivieren nach einem früheren Aufruf führt dazu, dass der Ersatz-Resolver sofort aufgerufen wird. Das Entfernen des Source-Branches der Deklaration oder das Löschen der Seite bricht den laufenden Aufruf ab; ein abgebrochener Aufruf schreibt nichts. Diese bedingten Deklarationen verwenden Inline-Code und erfordern das zulässige CSP-Profil.

Dies sind separate fortgeschrittene Tests, keine Voraussetzungen für den ersten Menu-Lesevorgang. Die Freigabesequenz wird mit zukünftigen vereinbarten Funktionen fortgesetzt; die vollseitige Erweiterung und die umgebungsweite Qualifizierung sind separate geplante Arbeiten.

## Limits und nächste Schritte

Bei HTTP wartet ein Lesevorgang mit abgelaufenem Cache auf die aktuelle Antwort; mit `sync=False`, oder in einem Worker ist ein Lesevorgang kein Versprechen dafür. `cacheTime` verwendet **Sekunden**, im Gegensatz zu Controller-Verzögerungen in Millisekunden. `None` (JS null) oder ein negativer Wert bedeutet einmal pro Resolver-Instanz; 0 bedeutet jeden expliziten Lesevorgang (mit `sync=False`, ein Lesevorgang während eines Aufrufs startet keinen anderen Aufruf). Fehler behalten den gespeicherten Wert und nennen die Deklaration: ein synchroner Lesevorgang löst den Fehler dem Leser aus, ein asynchroner Aufruf erreicht die Konsole.

`dataRemote` akzeptiert `_onCalling` (ein Ergebnis `false` führt keinen Aufruf durch, und ein späterer Lesevorgang versucht es erneut), aber kopieren Sie nicht dataRpc's `_onResult` oder `_onError` darauf, oder verwenden Sie `_init`, `_onBuilt`, `_onStart` dort. Eine authentifizierungsbewusste Umgebung ist weiterhin für geschützte Methoden erforderlich. Dieses In-Memory-Menü ist kein Datenbankdienst.

Fahren Sie fort mit [Setup- und Freigabesequenz](https://gramlot.readthedocs.io/en/latest/docs/public/025-try.html). Siehe auch [Leitfaden für Remote-Inhalte](https://gramlot.readthedocs.io/en/latest/docs/public/099-remote-content.html#gc-095-105) erläutert den vollständigen Vertrag.

**Beispieldaten:** `03-data_remote_data.tytx` stellt den anfänglichen Bag in Python und JavaScript bereit. Schnittstellenstandards initialisieren den UI-Status; Bindungen behandeln spätere Bearbeitungen.

</details>
