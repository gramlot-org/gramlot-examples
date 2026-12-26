# 5. Vom Resolver verwaltete Menü-Inhalte

Ein Menü besitzt seinen Resolver direkt, ohne eine `dataRemote` Deklaration oder einen separaten Data-Bereich. Sowohl die Popup- als auch die Toolbar-Exporteinträge verwenden:

```python
menu.menuline(caption="Export").menu(
    resolver="export_menu", resolver_document_id="^document.id",
    resolver_fail="^document.fail", cacheTime=30)
```

Das Untermenü wird beim Öffnen geladen. Geänderte Resolver-Argumente machen seinen Inhalt ungültig; sichtbare Menüs werden neu geladen, während geschlossene Menüs bis zum Öffnen warten. Das vorhandene RpcResolver-Cache-Verhalten gilt. Ein permanentes Menü mit einem Resolver wird beim Mounting geladen.

Der Endpunkt gibt eine geordnete `Bag`zurück; Knotenbeschriftungen sind stabile Vorkommen-Identitäten. Diese Lektion gibt alle drei Datensatztypen zurück:

```python
result.setItem("current", None, kind="command", command="documenti:export",
    parameters=dict(id=document_id, format="PDF"), disabled="^document.locked")
result.setItem("separator", None, kind="separator")
result.setItem("formats", formats_bag, kind="submenu", caption="Other formats")
result.setItem("recent", None, kind="submenu", caption="Recent documents",
    resolver="recent_menu", resolver_document_id=document_id)
```

Andere Formate ist ein bereits bereitgestelltes verschachteltes Bag. Aktuelle Dokumente hat seinen eigenen Lazy-Resolver, der aufgerufen wird, wenn dieses Untermenü geöffnet wird. Ein Untermenü wählt eine Inhaltsquelle. Ein Befehlsdatensatz hat kein untergeordnetes Bag; ein Trennzeichen akzeptiert nur seinen Typ.

Markiert, deaktiviert und verborgen können `^` Data-Bindings in den zurückgegebenen Datensätzen enthalten. Sie bleiben nach dem Laden aktiv und erfordern keine weitere Anfrage. Beschriftungen sind wörtlicher Text; Resolver-Daten können keine ausführbaren Event-Handler injizieren.

Probiere Dokument 0 für **Nessuna voce**. Aktiviere Resolver-Fehler und öffne Export für
**Impossibile caricare / Riprova**. Wiederholen ist explizit, nicht automatisch. Deaktiviere den Fehler und öffne erneut, um ihn zu beheben. Der Endpunkt und das Bag-Schema sind in Python sichtbar; die lokalen Effekte des Empfängers werden in logic.js angezeigt.

## Lesen Sie die Komposition

`main` wird wiederverwendet `commands` für beide Präsentationen. `export_menu` gibt das erste Bag zurück; `recent_menu` wird nur aufgerufen, wenn sein Untermenü geöffnet wird. Halten Sie die drei Verantwortungen getrennt: Python erstellt Source, der Endpunkt gibt Menüdaten zurück, und Browser Logic behandelt einen gewählten Befehl.
