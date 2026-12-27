# Kartenleitfäden

Ein neuer Betreiber übernimmt die Bestellung von Nordwerkstatt für zwölf Lampen. Die Kundenkarte identifiziert, wer Änderungen genehmigen kann; Liefer- und verschachtelte Adresskarten geben an, wann und wo die Waren ankommen sollen. Eine Live-Übergabezusammenfassung folgt dem Entwurf.

## Probieren Sie den vollständigen Workflow aus

1. Öffnen **Leitfaden für North Workshop Ltd** mithilfe der Informationsschaltfläche. Lesen Sie den
   Leitfaden zu Ansprechpartner, E-Mail und Telefon, und schließen Sie dann mit Escape.
2. Ändern Sie den Kontakt zu **Sam Taylor** und die Lieferstadt zu **Bath**.
3. Öffnen **Leitfaden für Lieferplan**. Seine aktuellen Ziel- und Kontaktabsätze
   verwenden diese Werte, gefolgt von der Speditionskoordinationsprüfliste.
4. Markieren Sie Lieferung **Überprüft**, falten Sie sie, öffnen Sie dann ihren Leitfaden aus der beibehaltenen
   Kopfzeile. Das Lesen der Anweisungen erweitert die Karte nicht und ändert den Entwurf nicht.
5. Erweitern Sie die Lieferung und öffnen **Leitfaden für Werkstattadresse**. Er erklärt alle sechs
   Zielfelder und gibt ein aussagekräftiges Beispiel für ein Tor oder eine Ladebucht.
6. Schalten Sie aus **Lieferleitfaden anzeigen**: die leere Anleitung hat keine Informationsschaltfläche.
   Stellen Sie sie wieder her und laden Sie die Karten neu. Bearbeitungen, Überprüfungsmarkierungen und Faltungszustände bleiben erhalten.

Der Kunden- und Adressleitfaden sind Markdown-Werte in `06-card_guides_data.tytx`. Jede Karte verwendet `doc="^.guide"` relativ zu seinem eigenen Datenpfad, um Beispieldokumentinhalte aus den Python- und JavaScript-Deklarationen herauszuhalten. Der Lieferleitfaden ist ein Datenwert, der von einer gewöhnlichen dataFormula aus dem Kunden-, Ziel- und Kontakt erzeugt wird; doc="^.guide" folgt ihm. Es gibt keine separate Kartenschablonsprache oder implizite doc_kw Zusammenführung. Wenn sich diese Datenwerte ändern, während das Popup offen ist, wird sein Inhalt aktualisiert, ohne die Geschäftsdaten zu ändern.

## Quelle und Umfang

Python @source guided_cards konstruiert die Kunden- und Lieferkarten;
guided_delivery liefert Lieferfelder und die verschachtelte Karte; guided_address
liefert das vollständige Adressformular. Alle drei werden im Code mit JavaScript-Varianten angezeigt. Das Öffnen/Schließen eines Leitfadens führt keinen RPC aus. Die Informationsschaltfläche ist eine native Schaltfläche; Enter/Leertaste aktivieren sie, Escape oder Schließen geben den Fokus zurück, und Klicks von außen schließen ab.

Dieses Increment zeigt schreibgeschütztes Markdown auf der Seite an. Rohes HTML wird als Text angezeigt und unsichere URL-Schemata werden vom gemeinsamen Markdown-Renderer abgelehnt. Das gemeinsame Archiv mit Dokumentationsadressen, Handbuchbereichen, bearbeitbaren Notizen, Sprachen und Berechtigungen bleibt eine separate resources/Kajenn-Increment, die der Eigentümer explizit auswählt. Es wird hier keine Archivierung, Bearbeitung oder Persistierung von Kundendatensätzen simuliert.
