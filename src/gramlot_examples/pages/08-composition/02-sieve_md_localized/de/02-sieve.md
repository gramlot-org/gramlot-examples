# Sieb des Eratosthenes

**Probieren Sie es aus:** Drücken Sie Step, um 2 zu entdecken, dann erneut, um 4 durchzustreichen. Start führt dieselbe Operation aus; Pause erhält den Fortschritt und Reset stellt das Gitter wieder her, während die gewählte Geschwindigkeit beibehalten wird.

Dieses Lernbeispiel findet alle 25 Primzahlen von 1 bis 100. Es startet **pausiert**.
Die Grenze ist absichtlich fest vorgegeben, damit die Seite ihre 100 Zellen mit einer Schleife aufbauen kann; die Lektion konzentriert sich auf reaktiven Zustand und Timing, nicht auf dynamische Gitterkonstruktion.

## Probieren Sie es

1. Drücken Sie **Step**: 2 wird Primzahl. Drücken Sie erneut: 4 wird zusammengesetzt.
2. Drücken Sie **Start**. Die umrandete Zelle und die Meldung erläutern die aktuelle Operation.
3. Ändern Sie **Sekunden pro Schritt**: ein kleineres Intervall wird schneller abgespielt.
4. Drücken Sie **Pause**: Farben, die aktuelle Position und Zähler bleiben dort, wo sie sind.
5. Verwenden Sie **Step** um eine Operation auszuführen, oder **Start** um fortzufahren.
6. Drücken Sie **Reset**, auch während der Ausführung: die Wiedergabe stoppt, 1 wird ausgeschlossen, und
   alle anderen Zellen kehren in ihren Anfangszustand zurück. Die gewählte Geschwindigkeit bleibt erhalten.

Start und Step sind während der Wiedergabe und nach Abschluss deaktiviert. Pause ist nur während der Wiedergabe aktiviert. Reset ist immer verfügbar. Eine Legende, durchgestrichene zusammengesetzte Zahlen, eine Umrandung der aktuellen Zelle und die erläuternde Meldung ergänzen die Farben.

## Timer → Data Bag → Bindings → sichtbarer Zustand

Die Python-Deklaration enthält den gesamten Planungsmechanismus:

```python
main_content.dataFormula(
    ".interval", "running ? delay : 0",
    running="^.running", delay="^.delay", _init=True)
main_content.dataController(func="step", _timing="^.interval")
```

`_timing` ist in **Sekunden**. Ein positiver Wert plant wiederholte Controller-Aufrufe; Null stoppt sie. Start setzt `.running` auf true; Pause setzt es auf false. Die Formel kombiniert diese Werte und das gewählte `.delay` in das Controller-Intervall. Das Ändern dieses Intervalls startet den Timer neu. Browser-Timer planen diskrete Schritte, keine präzisen Echtzeit-Frames; ein beschäftigter oder Hintergrund-Tab kann sie verzögern.

Sowohl der Timer als auch der Step-Button rufen **dieselbe `Logic.step(node)` Methode**.
auf. Der Algorithmus muss nicht wissen, ob eine Person oder der Timer ihn aufgerufen hat. Die manuelle Step-Schaltfläche ist während der Wiedergabe deaktiviert, um eine einzige Fortschrittsquelle zu sichern.

Eine Algorithmusoperation schreibt eine Klassifizierung in Data:

```javascript
node.SET(`.cells.n${multiple}`, 'composite');
```

Jede Zelle wurde einmal erstellt, mit einer Klasse, die an diesen Wert gebunden ist:

```python
grid.span(str(number),
          class_=f"^.cells.n{number}:sieve-cell sieve-{{}}")
```

Wenn `sieve.cells.n4` zu `composite`wird, erzeugt die Bindung die Klassen
`sieve-cell sieve-composite`. CSS liefert das Aussehen. Eine weitere Bindung auf
`aria_current` rahmt die zu verarbeitende Zahl ein. **Keine DOM-Abfragen, Zellersatz, manuelle Neuzeichnung oder CSS-Animationsschleife sind erforderlich.** Die sichtbare Animation ist eine Folge sichtbarer Reaktionen auf Änderungen im Data Bag.

Das Framework besitzt den Controller-Timer und verwirft ihn mit seinem Source-Knoten. Das Beispiel erstellt keinen unabhängigen `setInterval` oder Bereinigungsmechanismus.

## Der Algorithmus und sein Zustand

`reset()` erstellt einen neuen Bag von Zellklassifikationen. Dies ist abgeleiteter Algorithmus-Zustand, keine Server-Beispieldaten, daher wird er durch die benannte Reset-Operation initialisiert. Der Zustand ist explizit:

| Daten | Bedeutung |
| --- | --- |
| `cells.n1` … `cells.n100` | `pending`, `prime`, `composite`oder `excluded` für 1 |
| `prime` | Primzahl, deren Vielfache besucht werden; 0 vor dem ersten Schritt |
| `multiple` | Nächstes Vielfaches zum Durchstreichen |
| `current` | Im Raster hervorgehobene Zelle; 0 wenn keine |
| `count`, `steps` | Entdeckte Primzahlen und abgeschlossene Algorithmus-Operationen |
| `running`, `done` | Wiedergabe- und Abschluss-Zustand |
| `delay`, `interval` | Gewählte Geschwindigkeit und effektives Timer-Intervall |
| `message` | Erläuterung der letzten Operation |

`step()` markiert entweder ein Vielfaches oder findet die nächste ausstehende Zahl und markiert sie als Primzahl. Vielfache beginnen beim Quadrat der Primzahl: kleinere haben bereits einen kleineren Primfaktor. Einige zusammengesetzte Zahlen werden von späteren Primzahlen erneut aufgesucht; das ist harmlos, und die Hervorhebung/Nachricht zeigen die Operation weiterhin. Primzahlen, deren Quadrate 100 überschreiten, erfordern keine weiteren Durchstreichungen. Der Abschluss stoppt den Timer automatisch.

## Code lesen und wiederverwenden

Die Python-Seite trennt `controls()`, `grid()` und `explanation()`Die entsprechende JavaScript-Seite deklariert äquivalente Source. Die **gleiche Browser-Logic-Klasse** dient beiden Versionen: `reset`, `start`, `pause`und `step` werden in der unten gezeigten JS-Quelle angezeigt. Es gibt keine versteckte Python-Implementierung des Algorithmus und keinen Server-Aufruf pro Tick.

Alle Data-Pfade sind relativ zum `sieve` Kontext. Die Steuerelemente und das Raster zeigen die gleiche kontextbasierte Komposition wie Color Maker. Für nebeneinander liegende Instanzen sollten Sie auch die expliziten Button-IDs des Beispiels entfernen oder parametrisieren; nur die Data-Verschiebung macht feste HTML-IDs nicht eindeutig.
