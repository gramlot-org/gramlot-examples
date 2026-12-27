# Bearbeitbare Bilder

Wählen Sie ein PNG-, JPEG- oder WebP-Bild, passen Sie seinen Ausschnitt an und bestätigen Sie. Das erste Steuerelement speichert eine PNG-Daten-URL in der Data Bag der Seite. Das zweite sendet die PNG durch die Upload-Operation der Anwendung. Diese Demonstration gibt eine temporäre Daten-URL zurück und speichert das Bild nicht dauerhaft; eine Anwendung kann stattdessen die Bytes als Serverdatei oder in ihrer Datenbank speichern und eine anzeigbare URL zurückgeben.

Die Seite verbindet den Browser-Kamera-Anbieter explizit. Wenn der Kamerazugriff verfügbar ist, **Foto aufnehmen** öffnet eine Livevorschau; die Kamera stoppt nach der Aufnahme oder dem Abbrechen und das Bild wird im selben Editor geöffnet. Browserberechtigung und ein sicherer Kontext sind erforderlich.

Wenn die Bildschirmerfassung verfügbar ist, **Bildschirm erfassen** öffnet die Browser-Auswahl. Wählen Sie einen Bildschirm, ein Fenster oder eine Registerkarte; die Freigabe stoppt nach einem Frame und derselbe Editor ermöglicht es Ihnen, das Ergebnis einzurahmen. Browser- und Betriebssystemberechtigungen können erforderlich sein.

Uploads benötigen einen Server, der sie akzeptiert. Der Kajenn-Server und der Python-Uvicorn-Server von `gramlot-gallery` akzeptieren Uploads. Der serverlose Export akzeptiert sie auch. Die gehosteten öffentlichen Galerien, die anderen Python-Server und der Node.js/Bun-Server nicht: dort **Upload** kennzeichnet jede Datei mit „Upload ist in dieser Umgebung nicht verfügbar“. Die Zeile unter **Application Upload** gibt an, welcher Fall zutrifft; das **Browser only** Steuerelement funktioniert in beiden.
