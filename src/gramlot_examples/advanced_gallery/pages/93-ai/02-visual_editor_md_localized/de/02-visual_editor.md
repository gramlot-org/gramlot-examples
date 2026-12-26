# Visueller Editor mit Assistent

Der visuelle Editor der Tools-Familie mit einem Chat auf der rechten Seite. Beschreiben Sie eine Änderung in Worten, beispielsweise „ein Formlet mit Name und E-Mail hinzufügen“. Der Assistent bewertet zunächst die gesamte Anfrage, liest die relevanten Abschnitte der Gramlot-Handbücher und wendet dann nacheinander eine Source-Operation an. Der Editor validiert jede Operation. Der Assistent sieht das tatsächliche Ergebnis vor dem nächsten Schritt. Eine abgelehnte Operation hinterlässt die Source unverändert.

Wählen Sie zunächst einen Knoten aus, um ihn zum Standardziel zu machen. Eine manuelle Bearbeitung während einer Anfrage stoppt die folgenden Operationen. Jede Anfrage ermöglicht höchstens zwölf Bearbeitungen und acht manuelle Lesevorgänge. Der Chat akzeptiert nur Text und führt nie Skripte aus oder speichert Dateien.

Der Chat-Bereich sitzt neben dem visuellen Editor. Sein PageStore sendet die aktuelle Source, Auswahl und Widget-Metadaten an Anthropic. Der Editor empfängt jede angeforderte Änderung über einen gebundenen Data-Pfad. Der API-Schlüssel bleibt auf dem Server.

Wenn der Server setzt `GRAMLOT_AI_MODELS`, werden nur diese Modelle angeboten und jedes andere Modell wird abgelehnt. In der öffentlichen Galerie hat jede Sitzung auf einer Seite ein Anfragelimit. Ohne einen API-Schlüssel zeigt die Lektion „AI-Beispiele sind auf diesem Server nicht konfiguriert.“
