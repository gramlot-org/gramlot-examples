# Validierungsregeln

**Probieren Sie es aus:** Versuchen Sie einen leeren Namen, Menge 11 und eine fehlerhafte E-Mail. Vergleichen Sie Entwürfe mit akzeptierten Daten, machen Sie dann die E-Mail-Warnung blockierend und versuchen Sie es erneut.

Eine beschriftete groupBox enthält vier fokussierte Blöcke, jeder mit seinem eigenen Formlet. Sie teilen sich denselben `profile` Data Bag. Versuchen Sie erforderliche Werte, Länge, Normalisierung, bedingte Regeln, Warnungen und asynchrone Validierung. Das Gruppenkopier-Symbol kopiert den akzeptierten `profile` Bag als TYTX; sein Menü bietet auch JSON an. Ungültige Entwürfe werden nicht kopiert. Das erweiterbare Panel „Accepted-Data“ zeigt, was sich tatsächlich geändert hat.

**Verwendet:** gemeinsame Eingabevalidierung, Source-Bedingungen, benannte Logik und typisierte RPC. Der Endpunkt läuft auch im serverlosen Worker. Keine Datenbank oder Formularspeicherservice.

<details><summary>Weitere Details</summary>

```python
group = main_content.groupBox(datapath="profile", copy=True, lbl="Profile")
fields = group.formlet(lbl_position="L")
fields.textbox(value="^.code", validate_case="upper", validate_regex="(?:^[A-Z]{2,6}$)")
fields.textbox(value="^.email", validate_email=True, validate_email_iswarning="^.strict:=!{}")
fields.textbox(value="^.nickname", validate_call="checkNickname")
fields.textbox(value="^.remote_name", validate_remote="check_name")
```

Löschen Sie Name oder Appointment, um erforderliche Werte zu testen. Schreiben Sie mehr als 40 Zeichen in Notizen. Delivery akzeptiert eine aufgelistete Auswahl und darf nicht leer sein. Die groupBox deklariert `datapath="profile"` einmal; ihr Formlet erbt dies und Felder verwenden relative `^.field` Zeiger. Das Formlet richtet linke Beschriftungen automatisch aus, ohne feste Beschriftungsbreiten.

Versuchen Sie `abc` im Code: Der akzeptierte Wert wird `ABC`. Löschen Sie den Fallback: Er wird zu Gast. Quantity lehnt Werte außerhalb von 0–10 ab. Eine fehlerhafte E-Mail wird mit einer Warnung akzeptiert, es sei denn, der Blockierungsschalter ist aktiviert. Die Längenbedingung liest den aufgelösten `validate_enabled` Parameter als `enabled`.

Der lokale Rückruf reserviert `admin`. Der Endpunkt reserviert `taken` und normalisiert akzeptierte Namen in Großbuchstaben. Er gibt ein Validierungsergebnis zurück; er schreibt nicht in Data. Während ein Request ausstehend ist, behält Data seinen letzten Wert bei. Bei erneuter Bearbeitung, Änderung der Regeln oder Entfernen des Felds wird die alte Antwort ungültig. Timeout und Transportfehler lehnen den Kandidaten ab.

`validate_onAccept` läuft nach dem Data-Schreibvorgang. `validate_onReject` sieht den abgelehnten Kandidaten, während Data noch seinen vorherigen Wert enthält. Named Logic empfängt `(node, {value, result, validations, userChange, ...parameters})`; kleine Inline-Bedingungen/Texte müssen aus aktiviertem Source stammen. Die vollständige Syntax ist im Komponenten-Leitfaden für den Kern dokumentiert.

**Beispieldaten:** `04-validation_engine_data.tytx` liefert den initialen Bag in Python und JavaScript. Schnittstellen-Standard initialisieren den UI-Zustand; Bindungen handhaben spätere Bearbeitungen.

</details>

## Vergleichen Sie die Varianten

| Block | Was ändern | Was beobachten |
| --- | --- | --- |
| Erforderlich und Bereiche | Name oder Datum löschen; Menge 11 eingeben; lange Notiz schreiben | Erforderlich, Länge und typisierte Wertlimits |
| Normalisierung | Eingeben `abc`; Fallback löschen | `ABC` und `Guest` werden die akzeptierten Werte |
| Warnungen und Bedingungen | Ändern Sie beide Schalter, und versuchen Sie dann die Felder erneut | Derselbe Kandidat kann je nach Data warnen oder fehlschlagen |
| Callbacks und Remote | Versuchen Sie `admin` und `taken`dann gültige Namen | Lokale Callbacks und eine ausstehende Serverprüfung |

`main` setzt diese Blöcke zusammen. Jede Methode zeigt nur diese Familie von Deklarationen;
`accepted_values` zeigt ihre gemeinsamen Ergebnisse. Dies sind Feldvalidierungen außerhalb einer Formularsitzung; die Lektion zum Form-Status zeigt formulareigene Entwürfe, Fehler und Speicherung.
