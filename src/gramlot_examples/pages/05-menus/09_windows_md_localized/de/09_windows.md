# Fensterbefehle

`dialog` und `floatingPane` stammen aus der Layoutsammlung. `html_dialog` bedeutet immer natives HTML und bleibt für Low-Level-Framework-Anwendungen verfügbar.

```python
window = root.dialog(title="Editor", open="^editor.open",
                     movable=True, resizable=True, collapsible=True,
                     maximizable=True, maximized="^editor.maximized",
                     beforeClose="beforeClose", width="440px", height="360px")
frame = window.frame
frame.top.menu(presentation="bar").menuline("documenti:save")
frame.center.contentPane(frameTarget=True, selfsubscribe_save="save")
frame.bottom.menu(presentation="bar").menuline(caption="Close", action="closeWindow")
```

Der Frame ist ein Source-Child mit denselben fünf Regions-Helfern wie ein eigenständiger framePane. Fenstertitel-Steuerelemente sind separate Chrome. Open/Collapsed und Geometrie können an Data gebunden werden; ein abgeschlossenes Drag/Resize schreibt die Geometrie einmal. Plain `^` Bindings schreiben zurück; Literal- und Read-only-Bindings behalten die Standard-Komponentenregeln bei.

Dialog blockiert die Dokumentinteraktion, auch wenn eingeklappt. Floating ist nicht-modal. Dialog-Bewegung/Größenänderung/Zusammenbruch standardmäßig aus; Floating standardmäßig an. Beide starten geschlossen und ermöglichen das Schließen. Das Zusammenklappen behält den Frame bei und stellt seine erweiterten Dimensionen wieder her. Das Schließen behält den bereitgestellten Inhalt und Entwürfe bei; das Löschen von Source gibt das Fenster frei.

`beforeClose` ist eine benannte Logic-Methode, die mit dem Window Source und `{reason}`aufgerufen wird. Sie gibt bool oder Promise zurück<bool>; false lehnt ab. X, Escape und Source
`requestClose(reason)` verwenden diese Guard. Das Setzen von gebundenem open auf false umgeht dies explizit. Source-Löschung ist Teardown. Ungültige Ergebnisse/Fehler halten das Fenster offen mit einer Diagnose. Duplizierte ausstehende Schließanfragen werden zusammengefasst und abgelaufene Fertigstellung nach Schließung/Entsorgung wird ignoriert. Escape und X respektieren closable.

Versuchen Sie Tastaturenbewegung/Größenänderung mit Titel/Griff und Pfeilen, Fokuswiederherstellung, Save-Routing zu jedem Frame, Close-Veto, mehrere Fenster und Hintergrundbearbeitung. Ein natives Modal ist lokal für sein Dokument; es blockiert kein enthaltenes iframe. Maximieren ist optional auf beiden Komponenten (`maximizable=True`); `maximized` standardmäßig false und unterstützt bidirektionale Bindung. □ füllt den Dokumentviewport, ❐ stellt die normale Geometrie wieder her (geklemmt, wenn sich der Viewport verkleinert hat). Maximieren setzt Verschiebung und Größenänderung aus, ohne ihre erstellten Einstellungen zu ändern. Das Zusammenklappen ist unabhängig: Ein eingeklapptes maximiertes Fenster wird auf die Viewportgröße erweitert. Der Dialog bleibt während dieser Übergänge in derselben Modal-Sitzung; Floating bleibt nicht-modal. Schließen/Erneut öffnen behält Zustand und Inhalt bei. Geometrie-Bindings beschreiben weiterhin das normale Rechteck, nicht den maximierten Viewport. Wenn Sie Maximizable deaktivieren, wird die normale Größe wiederhergestellt. Persistente Geometrie über Neuladen hinweg und stabile Reife bleiben außerhalb dieses Tests.

## Lesen Sie die Komposition

Beide Fenster rufen auf `contents` um ihren Rahmen zu erstellen. Öffnen Sie jeden und probieren Sie die Hintergrundsteuerungen aus: Modalität ist der absichtliche Unterschied. Dann verschieben, ändern Sie die Größe, reduzieren und maximieren Sie; das Schließen und Wiedereröffnen muss die Seite Data beibehalten.

## Feldbezeichnungen

`lbl` deklariert die sichtbare Bezeichnung und ordnet sie der Eingabe über die gemeinsame labelbox zu. Es wird keine separate HTML-Bezeichnung oder wiederholter ARIA-Name benötigt.
