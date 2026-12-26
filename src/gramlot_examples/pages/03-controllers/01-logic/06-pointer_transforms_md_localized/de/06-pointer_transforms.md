# Bindungsausdrücke

**Versuchen Sie dies:** Ändern Sie die Zahl und vergleichen Sie ihre CSS-Breite und formatierte Text. Die Darstellung ändert sich; die gespeicherte Zahl behält ihren Typ.

Ändern Sie die Größe eines Balkens, aktivieren Sie ein Feld und zeigen Sie einen Betrag an. Dieselben typisierten Daten steuern alle drei: Sie lernen, wann Sie Text erzeugen und wann Sie einen booleschen Wert oder eine Zahl behalten.

**Verwendungen:** Source, Data, Attributzeiger und die Seitenformatierer. Keine Web Components oder Endpoint-Aufrufe. Frühere Lektionen behalten ihren Veröffentlichungsumfang.

**Versuchen Sie es:** Geben Sie 80 in „Width“ ein und löschen Sie es dann. Schalten Sie Draft ein, um Name zu bearbeiten. Ändern Sie Amount und vergleichen Sie den angezeigten Text mit dem Titel, der beim Überfahren angezeigt wird.

<details>
<summary>Weitere Details</summary>

## Ein Wert, eine Vorlage

Eine Zahl wird mit einer Vorlage nach dem Zeiger zu CSS-Text:

```python
main_content.div(width="^.width:{}px")
```

Lesen `.width`, dann ersetzen `{}` im Text nach `:`. Eine Data-Zahl 38 wird zur CSS-Zeichenfolge `38px`; Data enthält immer noch 38. Gewöhnlicher `${...}` Text ist Literal: `width="${pixels}px"` würde diese genaue Zeichenfolge setzen und nichts lesen. Um ein anderes Attribut desselben Knotens zu verwenden, schreiben Sie seinen Namen in einen Slot nach dem `:`, wie [c16 · Attributprojektion](../03-events/03-attribute_projection.md) zeigt.

## Ein Ausdruck behält seinen Ergebnistyp

```python
state.textbox(lbl="Name", id="name-input", value="^.name", readonly="^.draft:=!{}")
```

Nach `:=` kommt ein JavaScript-Ausdruck. Wenn Draft false ist, `!{}` ist true: Name ist schreibgeschützt. Mit Draft true wird es bearbeitbar. `:!{}` würde stattdessen Text erstellen, was nicht das beabsichtigte boolesche Ergebnis ist.

Behalten `value` als reinen Zeiger: Suffixumwandlungen sind nicht zulässig auf dem Widget-Wert. Sie definieren nicht, wie bearbeiteter Text zurück in Daten konvertiert wird.

## Format zuerst, Maske zweite

Für den Inhalt eines Absatzes sind gewöhnliche Attribute die klarste Wahl:

```python
main_content.p("^.amount", format="0.00", mask="Total: {} €")
```

`format` erzeugt den Zahlentext mit dem Seitengebietsschema; `mask` umhüllt diesen Text. Diese Seite deklariert `locale = "it-IT"`, also 1234,5 wird angezeigt als `Total: 1234,50 €`.

Für ein Attribut wie einen Tooltip verwenden Sie denselben Formatierer in einem Ausdruck:

```python
main_content.p("Amount tooltip", title="^.amount:=_F({}, {pattern: '0.00', mask: '{} €'})")
```

Der erste `{}` übergibt den typisierten Betrag. Das zitierte `'{} €'` ist die Maske, die an `_F`übergeben wird; es ist kein anderer Zeiger-Platzhalter. `_F` ruft dies auf `gramlot.format` und erstellt keine globale Funktion.

## Leere Werte

Ein gewöhnlicher Template-Slot erfordert einen nicht leeren Wert. Null oder eine leere Zeichenfolge macht die gesamte Vorlage null; das Ziel wendet sein übliches Null-Verhalten an. `0` und `False` sind gültige Werte. Verwenden `{?}` um eine leere Zeichenfolge explizit zu erlauben, zum Beispiel `title="^.name:Customer: {?}"`. Es lässt immer noch kein null zu.

Ausdrücke erhalten typisierte Werte, einschließlich null. Der eigenständige `mask` umhüllt formatierten Text; `gramlot.format(None)` gibt leeren Text zurück, ohne die Maske anzuwenden.

**Übung:** nur ändern `readonly="^.draft:=!{}"` zu `readonly="^.draft"`. **Ergebnis:** Das Kontrollkästchen hat jetzt die entgegengesetzte Wirkung; die Namensbindung ändert sich nicht.

**Beispieldaten:** `06-pointer_transforms_data.tytx` stellt den initialen Bag in Python und JavaScript zur Verfügung. Schnittstellenstandards initialisieren den UI-Status; Bindungen handhaben spätere Bearbeitungen.

</details>
