# Eco e shell locale

Il terminale superiore è collegato alla sessione `echo`. Digita: ogni tasto viene inviato al
server e torna indietro. **Invio** avvia una nuova riga. La barra sopra mostra i
valori che il componente scrive in Data: `connected`, `columns` e `rows`. Ridimensiona la
finestra e le colonne cambiano.

Su un server di sviluppo (con `GRAMLOT_DEV` impostato) si apre un secondo terminale per la sessione `shell`:
una shell locale su uno pseudo-terminale. Prova `ls`, `top` o `vim`, le frecce,
**Tab** e **Ctrl-C**. La dimensione del terminale viene comunicata alla shell, così
`top` si ridisegna con le nuove dimensioni.

La Page dichiara `terminal(session='echo')`. PageStore dichiara la sessione con il
decorator `@terminal`: un metodo asincrono che riceve la sessione e
usa `read`, `write` e `resized`. I byte viaggiano su un WebSocket dedicato,
`/gramlot/terminal`, non attraverso Data. `write` attende finché sullo schermo resta 1 MB
non ancora scritto, così la shell non viene letta più velocemente di quanto il browser possa disegnarla.

La shell viene eseguita con i diritti del processo server. Non viene mai offerta su un
server senza `GRAMLOT_DEV`. Risponde solo a una connessione proveniente da questa macchina
(`session.client` è un indirizzo di loopback), perché un programma su un’altra macchina può
inviare qualsiasi header `Host`. Risponde inoltre solo a una pagina aperta su `localhost` o
`127.0.0.1` (`session.host`): il controllo dell’origine del socket confronta `Origin` con
`Host`, valori che una pagina con DNS rebinding aperta in un browser locale può rendere uguali.
