# Interaktives Signallabor

Können sich zwei Wellen gegenseitig aufheben? Stellen Sie beide Quellen auf Sinus bei 3 Hz und Amplitude 0,80. Stellen Sie A auf 0° und B auf 180° ein, mit beiden Rauschreglern auf null. Wählen Sie **Summe**. Die einzelnen Diagramme oszillieren noch immer, aber der gemischte Spitzenwert rundet sich auf 0,000. Verschieben Sie B zurück auf 0°, und der Spitzenwert erreicht 1,600.

## Probieren Sie es

- Wählen Sie bis zu vier Generatoren aus. Das Ändern der Anzahl behält die Einstellungen inaktiver Generatoren bei. **Von A subtrahieren** berechnet A − B − C − D für vier Eingaben. **Multiplizieren** und **Durchschnitt** arbeiten auch abtastweise.
- Vergleichen Sie eine 16-Hz-Sinuswelle mit 64 und 512 Abtastungen pro Sekunde. Jedes Fenster umfasst eine Sekunde. Die Abtastrate ändert die Anzahl der Punkte unabhängig von der Animationsgeschwindigkeit. Scharfe Kanten werden direkt abgetastet und können Aliasing verursachen.
- Bewegen Sie den Zeiger über eine Spur. Alle Diagramme folgen derselben Zeitkoordinate. Die Eingabeskalen sind auf ±1,5 festgelegt. Die Ausgabe passt sich an das Ergebnis an.
- **Animieren** verschiebt das Fenster alle 100 ms um eine Hundertstel Sekunde. Pausieren Sie, um Spuren zu vergleichen. Rauschen ist deterministisch und wiederholt sich mit dem Fenster.
- Wählen Sie einen Platz und **Speichern**. Ändern Sie eine Wellenform oder laden Sie die Seite neu und wählen Sie **Wiederherstellen**. Die drei Plätze befinden sich in diesem Browser für den aktuellen Ursprung. Das Wiederherstellen pausiert die Animation und rekonstruiert die Abtastungen aus den gespeicherten Parametern und der Position.

## So funktioniert es

Der gleiche Generator ist bereitgestellt unter `lab.a` bis `lab.d`. Jeder verwendet relative Pfade für seine Parameter, Zusammenfassung, Abtastungen und Stil. Eine Formel beobachtet den lokalen Parameter Bag. Die Sampler-, Uhr- und Cursor-Gruppe werden absichtlich durch `lab.mix.rate`, `lab.offset`, `lab.step` und `lab.cursor`.

gemeinsam genutzt. Der Mischer beobachtet die vier Abtast-Arrays, die aktive Anzahl und die Operation. Sein Ergebnis steuert sowohl das Diagramm als auch den absoluten Spitzenwert. Versuchen Sie **Fernsteuerung des Signals** um die gleichen Eingaben von einer zweiten Seite aus zu ändern.
