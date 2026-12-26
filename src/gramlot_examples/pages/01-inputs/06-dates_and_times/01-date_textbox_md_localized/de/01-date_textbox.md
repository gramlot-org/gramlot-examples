# Datumsfelder

**Probieren Sie das aus:** Geben Sie „domani“ ein und verlassen Sie das Feld. Vergleichen Sie die langen und kurzen italienischen Datumsformate: Sie stellen dasselbe Zivildatum dar.

Geben Sie ein Kalenderdatum oder ein Wort wie „oggi“ oder „domani“ ein. Zwei Felder teilen sich ein Zivildatum.

**Verwendet:** die 0.3-Eingabesammlung, Labelbox, typisierte Data, Seitengebietsschema und Gramlot-Formatierung. Keine Endpunktaufrufe oder Validierungsmodul.

<details>
<summary>Weitere Details</summary>

Das Seitengebietsschema ist `it-IT`. Konzentrieren Sie sich auf ein Feld, um sein Kurzformat zu bearbeiten; verlassen Sie es, um sein ausgewähltes `format`zu sehen. Versuchen Sie `18/10/2026`, `oggi` und `domani`. Wörter wie `ieri`, `oggi` und `domani` sind relativ zu heute im Browser, unabhängig vom bereits im Feld enthaltenen Datum. Ein explizites `workdate="YYYY-MM-DD"` kann verwendet werden, wenn eine Anwendung bewusst einen anderen Referenztag benötigt.

Der Data-Wert ist ein Python- `date`-Objekt, transportiert als TYTX `D`; JavaScript stellt es als Date bei UTC-Mitternacht dar. Es bleibt ein Zivildatum, unabhängig von der Seiten-Zeitzone. `31/02/2026` ist ungültig und ändert Data nicht. Ausdrücke für Zeiträume werden abgelehnt: dieses Feld bearbeitet ein komplettes Datum. Löschen schreibt null; Escape bricht den Entwurf ab. Das Steuerelement ist zunächst ein Text-Editor; das Kalender-Popup des ersten Feldes wird unten beschrieben.

Machen Sie die Felder schreibgeschützt; versuchen Sie Layout-Varianten für Labels aus den Einstellungen (⚙) in der Galerie-Fußzeile. Beide Steuerelemente wahren den gemeinsamen Labelbox-Vertrag (`lbl_` und `box_`). Die Karten bleiben innerhalb von 24rem.

**Beispieldaten:** `01-date_textbox_data.tytx` liefern den anfänglichen Bag in Python und JavaScript. Interface-Standardwerte initialisieren den UI-Status; Bindings handhaben spätere Bearbeitungen.

</details>

Das erste Feld öffnet auch einen Kalender (Alt+Down oder seine Schaltfläche). Die zweite nutzt `calendar=False` um nur Text-Bearbeitung zu aktivieren. Siehe **Datumskalender** für die eigenständige Ansicht und gemeinsame Bindung.
