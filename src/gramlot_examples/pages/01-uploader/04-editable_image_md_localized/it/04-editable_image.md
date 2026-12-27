# Immagini modificabili

Scegli un'immagine PNG, JPEG o WebP, regola l'inquadratura e conferma. Il primo controllo memorizza un URL dati PNG nel Data Bag della pagina. Il secondo invia il PNG tramite l'operazione di caricamento dell'applicazione. Questa dimostrazione restituisce un URL dati temporaneo e non memorizza l'immagine in modo permanente; un'applicazione può invece salvare i byte come file sul server o nel proprio database e restituire un URL visualizzabile.

La pagina collega esplicitamente il provider della fotocamera del browser. Se l'accesso alla fotocamera è disponibile, **Scatta una foto** apre un'anteprima in tempo reale; la fotocamera si arresta dopo lo scatto o l'annullamento e l'immagine si apre nello stesso editor. Sono necessari i permessi del browser e un contesto sicuro.

Se l'acquisizione dello schermo è disponibile, **Acquisisci schermo** apre il selettore del browser. Seleziona uno schermo, una finestra o una scheda; la condivisione si interrompe dopo un singolo fotogramma e puoi inquadrare il risultato nello stesso editor. Potrebbero essere necessari i permessi del browser e del sistema operativo.

Per caricare file serve un server che li accetti. Il server Kajenn e il server Python Uvicorn di `gramlot-gallery` accettano i caricamenti. Anche l'esportazione serverless li accetta. Le gallerie pubbliche ospitate, gli altri server Python e il server Node.js/Bun, invece, non li accettano: in questi ambienti **Carica** contrassegna ogni file con «Caricamento non disponibile in questo ambiente». La riga sotto **Caricamento nell'applicazione** indica quale caso si applica; il controllo **Solo browser** funziona in entrambi i casi.
