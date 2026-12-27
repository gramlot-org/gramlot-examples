# Verbundene Seite

**Probieren Sie es aus:** Ändern Sie Menge und Optionen, und fordern Sie dann ein Angebot an. Die lokale Summe folgt Änderungen sofort; das letzte Server-Angebot bleibt sichtbar, bis die nächste erfolgreiche Anfrage erfolgt.

Ein kleines Bestellformular kombiniert Felder, eine Summe und eine SVG-Vorschau. Beginnen Sie mit dem **0.2.0 lokalen Teil**, wobei Bindungen und Controller die Seite aktualisieren.

Nach **Endpoint** und **Klick aufrufen**, zurück zum **0.2.14 Angebotsbereich**. Es sendet dieselben Eingaben nur, wenn Sie ein Angebot anfordern; eine fehlgeschlagene Anfrage behält das vorherige Angebot.

**Verwendet:** Lokale Bindung und Controller zunächst; Endpoint-Aufrufe mit `dataRpc` später. Das Modullayout stammt aus 0.2.5. Keine Bestellpersistenz.

<details>
<summary>Weitere Details</summary>

**Ziel:** Erklären Sie zunächst die lokale Seite, besuchen Sie dann dieselben Eingaben erneut, um ein Server-Ergebnis anzufordern und seinen Fehler zu behandeln.

**Vor dieser Lektion:** [b03 · Setter und Standardwerte](../../02-binding/01-paths_and_updates/03-setters_and_defaults.md), [b05 · Kontrollkästchen und Optionsschaltfläche](../../02-binding/02-editing/02-checkbox_radio.md), [b07 · Gebundenes SVG](../../02-binding/03-presentation/02-bound_svg.md), [b08 · Einfrieren](../../02-binding/01-paths_and_updates/04-freeze.md), [c01 · Formel](../01-logic/01-formula.md), [c03 · Benannte Logik](../01-logic/03-named_logic.md), [c06 · Schaltflächencontroller](../02-actions/01-button_controller.md). Diese Voraussetzungen unterstützen die lokale Phase. Kehren Sie für den Bereich 0.2.14 nur nach [c09 · Endpoint](../../04-rpc/01-server_calls/01-endpoint.md) und [c11 · Klick aufrufen](../../04-rpc/01-server_calls/03-call_on_click.md).

## Lesen Sie die Seite

Dies ist die **lokale 0.2.0 Geschichte**, mit der beibehaltenen 0.2.5 Logik-Modularrangement. Der Beispielbegleiter initialisiert Beschriftung, Radio-Flags und Geschenkwahl; Standardwerte initialisieren Menge und Live-Bearbeitung. Formeln leiten Summe/Radius ab und die benannte `paint` Controller wählt Farbe aus. Die Schaltfläche „Drücken“ behandelt ihr Ereignis, während die Befehlsleiste Einfrieren und Auftauen behandelt; die Logik findet die `later` und `notes` Knoten nach ihrem `nodeId` mit `gramlot.src.builder.nodeById`.

```python
pane.dataFormula(".total", "quantity * (large ? 3 : 1) + (gift ? 5 : 0)",
                 quantity="^.quantity", large="^.size.large", gift="^.gift", _init=True)
```

Die Beschriftung kommt von `01-end_to_end_data.tytx` vor dem Rendern. Sie kommt nicht verspätet über ein Netzwerk an. Die SVG- und Einfrieren-Abschnitte sind optionale lokale Tiefe: keiner ist für die spätere Server-Anfrage erforderlich. Lassen Sie den separat beschrifteten Angebotsbereich während dieses ersten Durchlaufs in Ruhe; er sendet keine Anfrage beim Start oder wenn sich Felder ändern.

Python erstellt Source auf dem Server; sein JavaScript-Pendant erstellt ihn auf Node/Bun oder in einem eigenständigen Worker. Bindungen, Aktionen und jede Logik führen im Browser aus; Python-Strings, die JavaScript enthalten, werden nicht von Python ausgeführt. Lesen Sie die Galerie **logic.js** Registerkarte (die Logic-Klasse aus `01-end_to_end.js`) neben der Python-Quelle.

## Probieren Sie es aus und prognostizieren Sie das Ergebnis

Erster Durchgang: Core 0.2.0, nur mit den lokalen Abschnitten.

1. Anfänglich erwartet „The story of a page“, Menge 2, Small, kein Geschenk, Summe 2 und Radius 28.
2. Wählen Sie Large, dann Gift wrap: Summe wird 11, Radius 64, und paint macht den Kreis rot, weil die Summe größer als 10 ist.
3. Drücken mit Shift: „Pressed 1 times“ und „with Shift“. Einfrieren, eine Notiz entfernen, dann auftauen: die Liste geht von zwei sichtbaren Notizen zu einer beim Auftauen.

## Ändern Sie es und überprüfen Sie selbst

Neu laden und Menge auf 3 ändern, Feld verlassen, während Small und kein Geschenk ausgewählt bleiben.

**Antwort:** Summe 3 und Radius 32. Dann wählen Sie Large: Summe 9 und Radius 56. Erklären Sie die Kette Eingabe → Data → Formel → SVG-Zeiger; es gibt keine explizite circle-update-Routine.

## Zurück nach c09/c11: der 0.2.14-Server-Schritt

Neu laden vor diesem Versuch. Die erste Stufe bleibt oben: dasselbe Formular besitzt Menge, Größe und Geschenk, und die lokale Formel treibt weiterhin Summe/Radius/Farbe an. Der neue Abschnitt deklariert eine Schaltfläche und eine separate Ergebnis-/Fehleranzeige:

```python
quotes.button("Request quote", type="button", id="request-quote").dataRpc(
    "quote", result_path=".quote", quantity="=.quantity",
    large="=.size.large", gift="=.gift",
    _onResult="this.SET('.quote_error', null)",
    _onError="this.SET('.quote_error', error.code + ': ' + error.message)")
```

`quote` ist eine Endpunktmethode auf Page, nicht auf Browser Logic. Python verwendet
`@endpoint`; JS verwendet `Page.registerEndpoint('quote')`. Es lehnt null oder eine Menge unter eins ab und gibt dann eine Zahl zurück. Der Host führt diese Methode aus (in der eigenständigen JS-Umgebung ist der Worker dieser Host). Es speichert keine Bestellung.

Die `=` Argumente werden gelesen, wenn die Schaltfläche ein Angebot anfordert. Sie lösen keine Anfragen bei Änderungen aus und sind keine eingefrorenen Kopien der Anfangswerte. `result_path`
schreibt `.quote`; die Anzeige folgt `^.quote`. Eine erfolgreiche Antwort löscht den vorherigen Fehler durch `_onResult`. Ein Fehler schreibt `.quote_error` durch
`_onError` und lässt das letzte erfolgreiche Angebot unverändert. **Server-Angebot ist eine Momentaufnahme, keine Live-Zusage für die aktuell bearbeiteten Felder.**

### Vorhersagen, anfordern, fehlschlagen und wiederherstellen

1. Nach dem Neu laden ist die lokale Summe 2 und Server quote/Request error sind leer.
   Kein `quote` Endpunktaufruf ist gelaufen.
2. Angebot anfordern: erwartet 2. Wählen Sie Large und Gift wrap: lokale Summe wird 11,
   aber Server quote bleibt 2. Fordern Sie erneut an: es wird 11.
3. Setzen Sie Quantity auf 0, verlassen Sie das Feld und fordern Sie an: lokale Summe ist 5, der Server
   zeigt an `application_error: Choose at least one item`, und sein letztes Angebot
   bleibt 11. Das Löschen von Quantity sendet auch null und wird von diesem Endpunkt abgelehnt.
4. Setzen Sie Quantity auf 3, verlassen Sie das Feld und fordern Sie an: erwartet Angebot 14 und einen leeren
   Fehler. Die vorhandene SVG und die lokalen Steuerelemente funktionieren während des gesamten Vorgangs weiterhin.

Wenn Sie Netzwerkverkehr überprüfen, zählen Sie nur `contentType: data`, `name: quote`: Das anfängliche Source-Laden ist ein anderer Aufruf. In einer Worker-Umgebung nutzt die Anfrage seinen Transport, nicht notwendigerweise HTTP.

### Unabhängige Quelländerungs-Übung

Fügen Sie eine feste Liefergebühr von 4 zum **zurückgegebenen Wert des Endpunkts hinzu**:

```python
return quantity * (3 if large else 1) + (5 if gift else 0) + 4
```

Fügen Sie im JS-Äquivalent `+ 4` hinzu zu `quote`s Rückgabeausdruck. Behalten Sie die lokale Formel, die Anfragadeklaration und die gebundene Anzeige unverändert bei. Laden Sie neu, wählen Sie Groß und Geschenkverpackung bei Menge 2 und fordern Sie an.

**Antwort:** Lokale Summe bleibt 11; Serverangebot wird 15. Kein neuer Event-Listener, keine Anfrage-Serialisierung oder Ergebnis-Kopier-Controller ist erforderlich. Menge 0 wird immer noch abgelehnt und behält 15. Stellen Sie den ursprünglichen Endpunkt nach der Übung wieder her. Die beiden Berechnungen werden absichtlich beibehalten, um Client-Vorschau und Host-Ergebnis zu vergleichen, nicht als gemeinsame produktive Preisgestaltungsimplementierung angeboten.

## Das gleiche Beispiel über Stufen hinweg

| Stufe | Was ausgeführt wird | Was der Lernende schreibt |
| --- | --- | --- |
| 0.2.0 lokale Geschichte | Browser-Bindungen, Formel, benannte Paint/Button-Logik | Eine lokale Berechnung; Zeiger verwenden sie für Text und SVG. Auf dieser Stufe existiert kein Serverangebot. |
| 0.2.5 beibehaltenes Modul-Layout | Benannte Browser-Logik neben der Python-Seite | Ein gemeinsames Logic-Modul für beide Sprachseiten; dies ändert die Organisation, nicht das frühere lokale Ergebnis. |
| 0.2.14 Erweiterung | Ein Page-Endpunkt, wenn die neue Schaltfläche ausgeführt wird | Endpunktregel, `dataRpc`, Ergebnis-Zeiger und kleine Fehler-/Erfolgs-Callbacks. Gramlot besitzt Transport und Ergebniszuweisung. |

Die Beibehaltung der früheren Stufe macht die zusätzliche Verantwortung sichtbar. Die spätere Seite hat mehr Gesamtcode, weil sie mehr tut; die Vereinfachung besteht darin, dass der Aufruf des Hosts keine Anwendungsanfrage-Leitungen oder manuelle Synchronisierung der Ergebnisanzeige erfordert. Der Endpunkt ersetzt eine völlig angemessene lokale Formel nicht nur, um das Beispiel kürzer zu machen.

Bei **0.2.16**, vergleichen Sie [c12 · Remote](../../04-rpc/02-remote_data/01-remote.md)
wenn der Host ein Source-Fragment konstruieren muss, oder [c14 · Data remote](../../04-rpc/02-remote_data/03-data_remote.md)
wenn ein Data-Wert beim Lesen träge geladen werden soll. Diese explizite Angebots-Aktion benötigt einen Wert jetzt, daher verwendet sie `dataRpc`; die Seite kombiniert nicht alle drei Mechanismen.

## Grenzen und nächster Schritt

Dies ist ein Arithmetik-Lehrbeispiel, keine Persistierung, Bestandsreservierung oder ein Produktionsauftragsablauf. Eine Server-Page ist pro Anfrage aktuell; die Anfrageparameter tragen die Werte und die Browser-Data enthält den zurückgegebenen Schnappschuss. Es gibt keine Remote-Source oder Lazy Resolver in c08. Inline-Formeln/Callbacks erfordern das angegebene CSP-Profil. Das Schließen/Freigeben gibt Provider/Listener frei; die Lektion behandelt nicht jeden Timing-, Transport- oder Lifecycle-Randfall.

Beim **ersten lokalen Durchgang**, mit [c15 · Lifecycle](../03-events/02-lifecycle.md)fortfahren, dann Projektion und Data-Austausch vor c09–c11. Nach Rückkehr zur **0.2.14-Erweiterung**, mit dem separaten Abschnitt 0.2.15 Source-auth von c11 fortfahren, dann c12–c14 bei 0.2.16. Der
[Datenverbindungs-Leitfaden](https://gramlot.readthedocs.io/en/latest/docs/public/097-data-binding.html#gc-095-080)
stellt den vollständigen Vertrag bereit. Installieren Sie keine alten Pakete, um diese Phasen auszuführen.

**Beispieldaten:** `01-end_to_end_data.tytx` stellen die anfängliche Bag in Python und JavaScript bereit. Interface-Standardwerte initialisieren den UI-Status; Bindungen behandeln spätere Bearbeitungen.

</details>
