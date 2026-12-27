# Nachrichten zwischen Frames austauschen

**Probieren Sie es aus:** Senden Sie eine Nachricht an das untergeordnete Element und antworten Sie darauf. Vergleichen Sie die beiden Protokolle, um zu sehen, welcher Frame jede Nachricht erhalten hat.

Senden Sie eine Nachricht an die eingebettete Seite und antworten Sie von dieser Seite aus. Das Beispiel verwendet den Page-Topic-Receiver aus **Veröffentlichen und abonnieren** und fügt ein Ziel zu `publish`.

**Nutzt:** Source, Data, benannte Logic, erstellte iframe-Referenzen und direktes Parent/Child `postMessage`. Keine Endpoint-Aufrufe oder Server-Messaging.

**Probieren Sie es:** Bearbeiten Sie die äußere Message und drücken Sie An untergeordnetes Element senden, sobald die Schaltfläche aktiviert ist. Beide Zusammenfassungen ändern sich: Die Veröffentlichung ist zunächst lokal und erreicht dann das ausgewählte untergeordnete Element. Bearbeiten Sie die Message des untergeordneten Elements und drücken Sie dessen Antwort an übergeordnetes Element. Das untergeordnete Element veröffentlicht zunächst lokal und das übergeordnete Element empfängt die Antwort.

<details>
<summary>Weitere Details</summary>

Der iframe `src` ist gebunden an `^.frame_url` und seine Größe stammt aus der `frame-preview` Klasse des Lektionsstylesheets. Der Setup-Controller schreibt `.frame_url` mit derselben Seite und dem `#child` Hash, damit sich die Seite selbst im iframe öffnet. Der iframe setzt `src_wrapper="data"` um die Beispieldaten zu laden, ohne den Galerie-Header und die Registerkarten zu wiederholen. Auf dieser untergeordneten Seite blendet der Controller den übergeordneten Abschnitt aus und schreibt keine URL, sodass die Verschachtelung nach einem untergeordneten Element stoppt. Der URL-Hash ist nur dieser Beispiel-Moduswahlschalter; er ist keine Messaging-Adresse.

Sowohl Python als auch JavaScript übergeben den iframe Source als `target`. Logic nutzt `{topic: 'message', iframe: target}`. Das untergeordnete Element nutzt `{topic: 'message', parent: true}`. Alle Frame-übergreifenden Aufrufe verwenden postMessage, einschließlich gleichursprünglicher Seiten; jede empfangende Seite aktiviert ihren gewöhnlichen subscribe_message Controller.

An untergeordnetes Element senden wird deaktiviert gestartet. Wenn das untergeordnete Element bereit ist, Nachrichten zu empfangen, setzt der `onStarted` Handler des iframe `.childReady` auf true und die Bindung aktiviert die Schaltfläche. Wenn die Verbindung unterbrochen wird, zeigt der Sender den Lieferfehler an. Es gibt keine automatische Warteschlange oder Broadcast. Source/DOM-Objekte bleiben lokal: Die iframe-Referenz wählt ein lokales Ziel aus, während nur die Nachrichtendaten die Verbindung kreuzen. Das Neuladen des untergeordneten Elements stellt eine neue Verbindung her.

**Übung:** Fügen Sie ein weiteres eigenes untergeordnetes Element hinzu und senden Sie nur an dessen Referenz. **Antwort:** Lokale Zustellung erfolgt weiterhin, aber nur das ausgewählte untergeordnete Element empfängt die Remote-Kopie. Es gibt in dieser Version keinen rekursiven Broadcast.

**Beispieldaten:** `05-frame_messages_data.tytx` liefert den ursprünglichen Bag in Python und JavaScript. Schnittstellen-Standards initialisieren den UI-Status; Bindungen verarbeiten später vorgenommene Änderungen.

</details>
