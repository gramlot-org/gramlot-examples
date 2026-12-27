# Confronta i profili dei temi

Inserisci il nome di un cliente senza salvare. Scegli **Blueprint** in **Tema di base**, poi **Pillow**.
Confronta l'altezza dei campi, il raggio degli angoli e la spaziatura della barra degli strumenti. Torna a **Standard**
e verifica che la bozza sia ancora presente.

L'anteprima richiama `gramlot.dom.mountIndexTheme("look")` all'avvio.
Il selettore legge i temi disponibili da `look.style.names` e scrive
la selezione in `look.style.name`, gli stessi binding usati da Settings.
Il tema modifica la presentazione, mentre il nome del cliente rimane in Data.
Il salvataggio è locale a questo esempio.

Per confrontare gli stili dei pulsanti, apri [Confronta gli stili](12_appearances.md).
