# Den Server über einen Button aufrufen

**Probieren Sie das:** Reservieren Sie den nicht verfügbaren Artikel und versuchen Sie dann die geschützte Aktion. Die Fehlermeldungen unterscheiden einen Anwendungsfehler von fehlender Authentifizierung.

Buttons rufen Endpunkte auf und zeigen Fehler an. Sie lernen, wie sich ein Anwendungsfehler von einer abgelehnten Anfrage unterscheidet; beide behalten das vorherige Ergebnis bei. Der spätere **0.2.15** Abschnitt vergleicht geschützten Source mit lediglich verborgenen Inhalten. Diese Galerie zeigt anonyme Ablehnung; das Kajenn-Handbuch behandelt authentifizierten Zugriff.

**Verwendet:** Button-gesteuerte `dataRpc` und Endpunkt-Autorisierung (0.2.14); Source-Autorisierung im späteren Teil (0.2.15).

<details>
<summary>Weitere Details</summary>

**Ziel:** Vergleichen Sie Anwendungsfehler und standardmäßige Ablehnung von Autorisierung auf demselben Button-Muster.

**Vor dieser Lektion:** [c06 · Button-Controller](../../03-controllers/02-actions/01-button_controller.md), [c09 · Endpunkt](01-endpoint.md), [c10 · Bei Änderung aufrufen](02-call_on_change.md).

## Seite lesen

Ein verschachtelter `dataRpc` ist der Klickmechanismus des Buttons. Reserve löst bewusst aus; Cancel wird durch `auth="admin"`. `_onError` geschrieben Fehlercode/Nachricht an Data. Ein fehlgeschlagener Aufruf überschreibt nicht `.reserved`.

```python
reserve.dataRpc("reserve", result_path=".reserved", item="=.item", _onError=SHOW_ERROR)
```

`error.remoteName` ist der Klassenname der Ausnahme, die der Server ausgelöst hat: `OutOfStock` in beiden Zwillingen. Die Seite zeigt `error.code` und `error.message`.

Python erstellt Source auf dem Server; sein JavaScript-Pendant erstellt ihn auf Node/Bun oder in einem eigenständigen Worker. Endpunkt-/Fragment-Methoden werden dort auch ausgeführt; Bindings und beliebige Logic werden im Browser ausgeführt. Ein Worker ist kein privater Server.

## Probieren Sie es und prognostizieren Sie das Ergebnis

1. Reservieren Sie Lamp: erwartet `application_error: Lamp is out of stock`; Reserved bleibt leer.
2. Stornieren Sie in der gewöhnlichen anonymen Galerie: erwartet `not_authenticated`; Reserved bleibt leer und die geschützte Methode wird nicht ausgeführt.

## Ändern Sie es und überprüfen Sie selbst

Hinzufügen `stock.reserved` mit Wert `"unchanged"` zu `03-call_on_click_data.tytx` und wiederholen Sie beide Fehler.

**Antwort:** der vorhandene Wert bleibt unverändert; ein fehlgeschlagener Aufruf ist kein erfolgreiches Null-/Falsch-Ergebnis. Die Fehleranzeige ändert sich stattdessen.

## Das gleiche Beispiel über alle Phasen

c06 verschachtelte einen lokalen Controller in einem Button. Diese Phase 0.2.14 verschachtelt `dataRpc` stattdessen: Dispatch und Ergebnis-/Fehler-Leitungen gehören zum Provider. Sie schreiben keinen lokalen Controller allein, um eine HTTP-Anfrage zu konstruieren.

Am Ende der Phase 0.2.14 Endpunkt kehren Sie zu [c08 · End-to-End-Geschichte](../../03-controllers/04-complete_examples/01-end_to_end.md) für seine separat gekennzeichnete Zitat-/Ergebnis-/Fehler-Erweiterung zurück, bevor Sie unten fortfahren.

## Spätere Phase: Source-Autorisierung (0.2.15)

Behalten Sie die obige Endpunkt-Testversion 0.2.14 bei. Der hinzugefügte Abschnitt zeigt eine später verfügbare Funktion auf der gleichen Seite: `auth="admin"` entfernt einen geschützten Absatz aus der zurückgegebenen Source, wenn die Umgebung keine autorisierte Identität hat. Der verborgene Absatz bleibt in Source und DOM mit `hidden=True`.

Überprüfen Sie auf dem gemeinsamen FileServer die Haupt-Source-Antwort und das DOM. Erwarten Sie kein `protected-source` node und keine „Source-auth marker“; erwarten Sie `hidden-source` existieren, obwohl es unsichtbar ist. Übung: entfernen Sie in Ihrer bearbeitbaren Kopie nur das `auth` attribute des geschützten Absatzes. **Antwort:** es wird nun bereitgestellt und ist sichtbar. Stellen Sie die Regel nach dem Test wieder her. Das Ausblenden eines Knotens schützt seinen Inhalt nicht.

Authentifizierte allow/deny und eine anschließende anonyme Anfrage gehören zum [Kajenn-Authentifizierungs-Walkthrough](https://gramlot-py-server.readthedocs.io/en/latest/505-kajenn.html#gp-505-030), mit der vorhandenen Site-Identity-Integration. Der Walkthrough prüft anonyme, abgelehnte, erlaubte und wiederum anonyme Anfragen; die gemeinsame Galerie implementiert kein Login-System.

## Limits und nächster Schritt

Ein identitätsabhängiger Adapter kann unterschiedliche Auth-Ergebnisse basierend auf den Benutzer-Tags erzeugen. Diese Seite demonstriert standardmäßige Ablehnung, nicht Login oder eine authentifizierte allow/deny-Matrix. Der separat gekennzeichnete Abschnitt 0.2.15 demonstriert Source-Auslassung; die Endpoint-Schaltflächen bleiben beim früheren Schritt 0.2.14. Ohne `_onError`erreichen Fehler die Konsole.

Fahren Sie fort mit [c12 · Remote](../02-remote_data/01-remote.md). Siehe auch [Server-Calls-Anleitung](https://gramlot.readthedocs.io/en/latest/docs/public/098-server-calls.html#gc-095-100) erklärt den vollständigen Vertrag.

**Beispieldaten:** `03-call_on_click_data.tytx` liefert das initiale Bag in Python und JavaScript. Schnittstellen-Standardwerte initialisieren den UI-Status; Bindings handhaben spätere Bearbeitungen.

</details>
