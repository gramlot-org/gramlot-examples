# Echo und lokale Shell

Das obere Terminal ist verbunden mit der `echo` Session. Eingabe: Jede Taste geht zum Server und kommt zurück. **Eingabetaste** startet eine neue Zeile. Die Leiste darüber zeigt die Werte, die die Komponente in Data schreibt: `connected`, `columns` und `rows`. Passen Sie das Fenster an und die Spalten ändern sich.

Auf einem Entwicklungsserver (`GRAMLOT_DEV` gesetzt) öffnet sich ein zweites Terminal zur `shell`
Session: eine lokale Shell auf einem Pseudo-Terminal. Probieren Sie `ls`, `top` oder `vim`. Die Pfeile,
**Tabulatortaste** und **Strg+C**. Die Größe des Terminals erreicht die Shell, so dass `top` beim neuen Format neu gezeichnet wird.

Die Page erklärt `terminal(session='echo')`. Der PageStore erklärt die Session mit dem `@terminal` Dekorator: eine asynchrone Methode, die die Session empfängt und nutzt `read`, `write` und `resized`. Die Bytes reisen auf ihrem eigenen WebSocket,
`/gramlot/terminal`, nicht durch Data. `write` wartet, während der Bildschirm 1 MB noch nicht geschrieben hat, damit die Shell nicht schneller gelesen wird, als der Browser zeichnen kann.

Die Shell läuft mit den Rechten des Serverprozesses. Sie wird nie auf einem Server ohne `GRAMLOT_DEV`angeboten. Sie antwortet nur auf eine Verbindung von diesem Computer (`session.client` ist eine Loopback-Adresse), da ein Programm auf einem anderen Computer beliebige `Host` Header senden kann. Sie antwortet auch nur auf eine Seite, die unter `localhost` oder
`127.0.0.1` (`session.host`geöffnet wurde): Die Ursprungsprüfung des Sockets vergleicht `Origin` mit
`Host`, das eine DNS-Rebinding-Seite in einem lokalen Browser gleich machen kann.
