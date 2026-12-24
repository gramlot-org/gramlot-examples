# Prova del terminale

Il componente `terminal` (gramlot-org/gramlot#87) si connette a due sessioni `@terminal`
di un PageStore: `echo`, sempre disponibile, e `shell`, una shell locale su uno
pseudo-terminale, disponibile solo quando è impostato `GRAMLOT_DEV`.

Servono un core e un adapter Python con sessioni terminale, e un host WebSocket:

```sh
GRAMLOT_DEV=YES gramlot uvicorn gallery --websocket --port 8774 \
  --catalog /absolute/path/to/trials/terminal/catalog.json \
            /absolute/path/to/trials/terminal/pages
```

La shell usa uno pseudo-terminale e funziona solo su sistemi POSIX. Viene eseguita con i
permessi del processo server: non impostare mai `GRAMLOT_DEV` su un server pubblico. Accetta solo
connessioni provenienti da questa macchina (un indirizzo peer di loopback) per una pagina aperta
su `localhost` o `127.0.0.1` (l'header `Host` del socket): il primo controllo blocca
le altre macchine, che possono inviare qualsiasi valore `Host`; il secondo blocca le pagine
con DNS rebinding.
