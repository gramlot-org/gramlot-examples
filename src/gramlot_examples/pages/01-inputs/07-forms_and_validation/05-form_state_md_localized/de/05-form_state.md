# Formularzustand

Ein Formlet ordnet Felder an. `form=True` gibt ihrem Source-Bereich einen lokalen Formular-Lebenszyklus. Das nächste Formular besitzt die Grundlage und die Register; relative Bindungen halten den Block wiederverwendbar.

1. Ändern **Mario** zu **Luigi** und das Feld verlassen: **geändert**, gelb.
2. Geben Sie **Mario** erneut ein: **ok**, grün. Es gibt keine Nettoänderung zu speichern.
3. Löschen Sie Name oder geben Sie Betrag ein **-3**: **Fehler**, rot. Die aktuellen Daten enthalten diesen
   eingegebenen Wert, obwohl die Validierung fehlschlägt.
4. Geben Sie **-** als Betrag oder **kein Datum** als Datum ein. Source behält den unvollendeten
   Text; Daten behalten die letzte eingegebene Zahl/Datum. Speichern bleibt nicht verfügbar.
5. Code eingeben **vergeben** und das Feld verlassen: Speichern bleibt während der Remote-
   Prüfung blockiert, dann zeigt das Feld die Ablehnung. Ein verfügbarer Code löscht sie.
6. **Lokal speichern** akzeptiert den aktuellen gültigen Snapshot. **Wiederherstellen** stellt ihn wieder her
   ohne Steuerelemente neu zu erstellen. Das erneute Laden verwirft diesen lokalen Snapshot.

`this.formState.registers` enthält Grundlage, Änderungen, Fehler, ausstehende und Entwürfe Bags im Formular Source. Eine Änderung behält ihren Grundlagenwert bei, nicht nur den letzten Tastendruck. `formStatus` ist ein Selbstthema, das eine abgeleitete Zusammenfassung trägt. Dieses Beispiel projiziert diese Zusammenfassung in `ui`, außerhalb `record`, sodass UI-Änderungen keine Formularänderungen sind.

Dies ist ein GUI-Lebenszyklus-Beispiel, keine Datenbankpersistenz. Rückgängigmachen/Wiederherstellen, verschachtelte Formularspeicher und Serverbestätigung gehören zu späteren Inkrementierungen.
