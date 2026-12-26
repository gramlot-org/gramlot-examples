# Entwurf beim Durchsuchen von Einstellungen beibehalten

1. Öffnen **Einstellungen** mit dem Zahnrad direkt davor **Details**. In **Allgemein**, ersetzen Sie Alex durch Ihren Anzeigenamen.
2. Erweitern Sie **Verbindungen** und wählen Sie **Proxy**. Geben Sie ein `proxy.example.org`. Mit der Tastatur den Fokus auf Verbindungen setzen, Pfeil nach rechts drücken, um es zu erweitern, Pfeil nach rechts erneut drücken, um Proxy zu erreichen, dann Eingabetaste.
3. Zurück zu **Allgemein**. Ihr Name ist immer noch vorhanden. Legen Sie ein Modell in **LLM** und einen Branch in **Repository**. fest. Schließen Sie Einstellungen und öffnen Sie **Details** , um den Proxy-Host neben dem aktualisierten Profil anzuzeigen.
4. Ziehen Sie das Trennzeichen, um die Struktur zu ändern. Erweitern Sie **Erscheinungsbild** und wählen Sie **Design**, **Stil** oder **Widgets**. Verkleinern Sie das Fenster und die Navigation wird über dem Editor angezeigt.
5. Öffnen Sie **Details**. Wechseln Sie von **Verbindung** zu **Branch** , um einen generischen OptionsPane mit unabhängiger Navigation anzuzeigen.

## Funktionsweise der Auswahl

Jeder Aufruf von `section(path, title)` fügt einen Struktureintrag hinzu und gibt einen Inhaltsbereich zurück. Deklarieren Sie `connections` vor `connections.proxy`. Die Struktur schreibt den ausgewählten Pfad in `.selectedPath`. Der Stack liest ihn als `selectedPage` und zeigt den passenden Bereich an. Verborgene Editoren bleiben bereitgestellt. Die Vorschau liest die gleichen relativen Bindungen wie die Eingaben.

IndexPage übergibt einen **SettingsPane** an die Einstellungsmethode der Seite. Deklarieren Sie nur die Abschnitte, die spezifisch für Ihre Anwendung sind. Gramlot fügt **Erscheinungsbild** zuletzt hinzu, einschließlich der geerbten **Design**, **Stil** und **Widgets** untergeordnete Abschnitte. Das Aufrufen der übergeordneten Einstellungsmethode oder das selbstständige Hinzufügen von Appearance würde diese Arbeit duplizieren.

**Details** verwendet einen **OptionsPane** direkt. Es zeigt nur die von Ihnen deklarierten Abschnitte an. Sein eigener `connectionPreview` datapath hält die Auswahl unabhängig von Einstellungen. Die schreibgeschützten Felder verwenden absolute Zeiger wie `^index.proxy` um Änderungen im Arbeitsbereich zu verfolgen.

Das Beispielprofil befindet sich in Seite Data. Es macht keine Repository- oder Modellanfragen. Eine Anwendung stellt ihren eigenen Speicherbetrieb bereit und speichert Anmeldedaten auf dem Server.
