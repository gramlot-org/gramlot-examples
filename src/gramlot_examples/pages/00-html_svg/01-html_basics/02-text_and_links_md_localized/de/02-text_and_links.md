# Text und Links

**Probieren Sie das:** Folgen Sie dem lokalen Link und vergleichen Sie Hervorhebung, zitierte Text und das Codebeispiel. Das Literal <tag> bleibt Text statt ein HTML-Element zu werden.

Absätze, Hervorhebung und Links auf einer Seite. Sie erfahren, wie Sie Text und Elemente kombinieren und gleichzeitig normalen Text sicher anzeigen.

**Verwendet:** Source und natives HTML/SVG. Keine Datenbindung.

<details>
<summary>Weitere Details</summary>

**Ziel:** Kombinieren Sie Text und Links, während Sie literalen Text beibehalten.

**Vor dieser Lektion:** [e01 · Hallo Welt](01-hello_world.md). 

## Die Seite lesen

Der Absatz hat Text und `strong`, `em`, `span` und `a` Kinder. Das `pre().code(...)` Paar präsentiert Code als Text. Ein Fragment-Link verwendet das HTML `id`, nicht ein Source-Label.

```python
main_content.h3("A local destination", id="destination")
main_content.a("Jump back to the heading", href="#destination")
```

Python erstellt Source auf dem Server; sein JavaScript-Gegenstück erstellt es auf Node/Bun oder in einem eigenständigen Worker. Bindungen, Aktionen und jede Logik werden im Browser ausgeführt; Python-Strings mit JavaScript werden nicht von Python ausgeführt.

## Probieren Sie es und vorhersagen Sie das Ergebnis

1. Finden Sie das Literal `<tag>` Text: Er wird angezeigt, nicht in ein Element umgewandelt.
2. Aktivieren Sie „Zurück zur Überschrift springen“: Der Browser wechselt zu „Ein lokales Ziel“. Der Standards-Link öffnet eine externe Seite separat.

## Ändern Sie es und überprüfen Sie sich selbst

Hinzufügen `main_content.h3("More", id="more")` und `main_content.a("Read more", href="#more")`.

**Antwort:** Der neue Link springt zur neuen Überschrift. Wenn Sie nur `href` zu `#missing` ändern, wird kein Ziel erstellt: Die beiden Namen müssen übereinstimmen.

## Grenzen und nächste Schritte

Der externe Link benötigt eine Netzwerkverbindung. Lokale Links sind native Browser-Navigation, keine Gramlot-Router oder eine Anforderung für Remote Source.

Weiter mit [e03 · Listen](03-lists.md). Siehe auch [Authoring-Referenz](https://gramlot.readthedocs.io/en/latest/docs/public/095-writing-pages.html) erklärt den vollständigen Vertrag.

</details>
