# Upload-Warteschlange und Metadaten

Wählen Sie zwei Dateien und markieren Sie jeden Dateinamen in der Warteschlange. Geben Sie einen Titel und eine Beschreibung für jede ein, und wählen Sie dann die erste Datei erneut, um ihre eigenen Werte anzuzeigen. **Upload** sendet jede Datei mit den Feldern, die zu ihrer Zeile gehören. Das Formular wird nach Beginn einer Übertragung schreibgeschützt.

Das Beispiel verwendet den gemeinsamen Uploader, einen `selectedPath` Datenbindung und gewöhnliche Gramlot-Steuerelemente mit einem reaktiven Datenpfad. Die Anwendung deklariert die Felder und validiert sie in ihrem Upload-Vorgang. Sie zählt Bytes und gibt die Felder zurück, speichert aber **keine** Dateiinhalte. Jede Datei ist auf 1 MiB begrenzt.

Uploads benötigen einen Server, der diese akzeptiert. Der Kajenn-Server und der Python-Uvicorn-Server von `gramlot-gallery` akzeptieren Uploads. Der serverlose Export akzeptiert sie ebenfalls. Die gehosteten öffentlichen Galerien, die anderen Python-Server und der Node.js-/Bun-Server nicht: dort **Upload** markiert jede Datei mit „Upload ist in dieser Umgebung nicht verfügbar“. Die Zeile oben auf der Seite gibt an, welcher Fall zutrifft; das Auswählen von Dateien und das Bearbeiten der Warteschlange funktionieren in beiden Fällen.
