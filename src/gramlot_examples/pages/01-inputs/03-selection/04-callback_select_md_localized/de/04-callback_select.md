# Auswahlmöglichkeiten mit Rückruf aus dem Browser laden

**Probieren Sie es aus:** Suchen Sie Sample 02 und wählen Sie ein Ergebnis. Der Browser-Rückruf liest eine lokale Bag; der ausgewählte Code erscheint in beiden Feldern ohne Serveraufruf.

Suchen Sie 100 zufällige Samples, die einmal auf dieser Seite generiert wurden. Der Rückruf liest eine Data Bag ohne Serveranforderung.

**Nutzt:** die 0.3-Eingabesammlung, gemeinsame Labelbox, Source- und Data-Bindungen sowie benannte Browser-Logic. Keine Endpunkte oder Validierungs-Engine.

<details>
<summary>Weitere Details</summary>

Suchen `Sample 02` um die Samples 020–029 anzuzeigen, wählen Sie dann eines aus. Das zweite Feld stellt seine Beschriftung aus dem ausgewählten Code wieder her. Eine erneute Suche regeneriert die Zufallswerte nicht: inspizieren Sie `samples` im Data Inspector, um dieselben 100 Datensätze anzusehen.

Python deklariert das Steuerelement und benennt seine Browser-Logic-Methode:

```python
fields.callbackSelect(value="^choice", callback="searchChoices", lbl="Sample")
```

Die Logic-Methode erhält `(node, kw)`. `_querystring` fordert Übereinstimmungen an; `_id` fordert den Datensatz eines bereits in Data vorhandenen Codes an. Es gibt zurück `{rows, identifier: 'id', caption: 'name'}`. Zeilen sind Objekte mit String-Codes und Beschriftungen. Das Beispiel liest diese aus einer Data Bag, die durch einen normalen Startup-Controller initialisiert wird. Kein Endpunkt, manueller DOM-Code oder zweiter Anwendungszustand ist erforderlich.

Ein Rückruf kann auch ein Promise zurückgeben. Das Steuerelement zeigt einen ausstehenden Status an und verwirft Antworten von überholten Suchen oder entfernten Steuerelementen. Rückruffehler werden unter der Eingabe angezeigt. Die gleichen Code-/Beschriftungs-, Tastatur- und ungültige Entwurfsregeln gelten wie bei Filtering select.

Aktivieren Sie den Schreibschutz-Modus ohne Eingabe zu ersetzen; Label-Layout-Varianten finden Sie in den Einstellungen (⚙) in der Galerie-Fußzeile. Beide Felder verwenden denselben `lbl_` und `box_` Vertrag wie die früheren Steuerelemente mit kompakten Karten und begrenzten Feldbreiten.

</details>
