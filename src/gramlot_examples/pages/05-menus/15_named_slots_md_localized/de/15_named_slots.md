# Benannte Slots für eine Packliste

Wählen **Neue Zeile** und **Schachtel mit Stiften**. Eine neue Zeile erscheint mit Menge 12. Wählen Sie sie aus, um sie zu testen **Duplizieren** oder **Löschen**. Verwenden **Zeilen filtern** um Pads zu finden, dann den Filter löschen.

Doppelklick auf **Produktname** um sein Formular zu öffnen. Verwenden Sie die Pfeile, um eine andere Zeile zu besuchen. Löschen Sie Product und verlassen Sie das Feld. Klicken Sie auf das rote Statuslicht, um zu sehen, welches Feld Aufmerksamkeit erfordert. Geben Sie ein Produkt ein und speichern Sie. Das Grid zeigt die Änderung bis Sie die Lektion neu laden.

## Wohin geht jeder Befehl?

| Besitzer | Namen in der Symbolleiste | Ergebnis |
| --- | --- | --- |
| Seite | `heading,*,languageSelector` | `heading_text` liefert den Text für die eigene Lektion `slot_heading`. Der Standard-Selector bietet die konfigurierten Sprachen. |
| Grid | `addrow,duprow,delrow,\|,*,searchOn` | Das voreingestellte Menü, Auswahlbefehle und Filter wirken auf die Packliste. Menge unterstützt auch Inline-Bearbeitung. |
| Verknüpftes Formular | `navigation,*,semaphore,\|,formcommands,locker` | Navigieren Sie in der Sammlung, überprüfen Sie die Validierung, bearbeiten Sie den aktuellen Datensatz oder sperren Sie ihn. |

Der Builder erweitert die Slot-Namen, wenn er die Seite erstellt. Ein vertikaler Strich trennt Gruppen und ein Asterisk füllt den freien Platz. Grid und Formular liefern die Befehlsziele.

`navigation` erweitert sich zu first, previous, next und last. `formcommands` erweitert sich zu delete, add, revert und save. Der Memory Store verwendet `identifier="nodelabel"` sodass zwei Zeilen den gleichen Produktnamen haben können und dennoch separate Datensätze öffnen.
