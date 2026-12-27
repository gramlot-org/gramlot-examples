# Guide delle schede

Un nuovo operatore prende in carico l'ordine di North Workshop per dodici luci. La
scheda cliente indica chi può approvare le modifiche; le schede di consegna e
dell'indirizzo annidato specificano quando e dove devono arrivare i prodotti. Un
riepilogo aggiornato in tempo reale accompagna la bozza.

## Prova il flusso di lavoro completo

1. Apri **Guida per North Workshop Ltd** con il pulsante delle informazioni. Leggi le
   indicazioni sul referente acquisti, sull'email e sul telefono, poi chiudi con Escape.
2. Cambia il contatto in **Sam Taylor** e la città di consegna in **Bath**.
3. Apri **Guida per il piano di consegna**. I paragrafi sulla destinazione attuale e
   sul contatto riportano quei valori, seguiti dalla checklist per la prenotazione
   del corriere.
4. Segna la consegna come **Esaminata**, comprimila, poi apri la relativa guida
   dall'intestazione rimasta visibile. Leggere le istruzioni non espande la scheda
   né modifica la bozza.
5. Espandi la consegna e apri **Guida per l'indirizzo del laboratorio**. La guida
   descrive tutti e sei i campi della destinazione e fornisce un esempio utile con
   cancello e baia di carico.
6. Disattiva **Mostra la guida alla consegna**: la guida vuota non ha il pulsante
   delle informazioni. Riattivala e ricarica le schede. Le modifiche, i segni di
   revisione e gli stati di compressione rimangono invariati.

Le guide del cliente e dell'indirizzo sono valori Markdown in `06-card_guides_data.tytx`.
Ogni scheda usa `doc="^.guide"` rispetto al proprio datapath, mantenendo i contenuti
esemplificativi del documento separati dalle dichiarazioni Python e JavaScript. La
guida alla consegna è un valore Data prodotto da una normale dataFormula, basata
sul cliente, sulla destinazione e sul contatto; doc="^.guide" vi fa riferimento.
Non esiste un linguaggio separato per i template delle schede né un merge implicito
di doc_kw. Se questi valori Data cambiano mentre il popup è aperto, il suo contenuto
si aggiorna senza modificare i dati aziendali.

## Origine e ambito

Python @source guided_cards crea le schede del cliente e della consegna;
guided_delivery fornisce i campi della consegna e la scheda annidata;
guided_address fornisce il modulo completo dell'indirizzo. Tutte e tre sono
mostrate in Code con le rispettive versioni JavaScript. Aprire o chiudere una guida
non effettua chiamate RPC. Il pulsante delle informazioni è un pulsante nativo;
Enter/Space lo attivano, Escape o Chiudi restituisce il focus e i clic all'esterno
chiudono la guida.

Questo incremento mostra Markdown in sola lettura nella pagina. L'HTML grezzo viene
visualizzato come testo e gli schemi URL non sicuri vengono rifiutati dal renderer
Markdown condiviso. L'archivio condiviso di indirizzi della documentazione, sezioni
del manuale, note modificabili, lingue e permessi resta un incremento separato
resources/Kajenn, selezionato esplicitamente dal proprietario. Qui non vengono
simulati archivi, modifiche o persistenza delle schede cliente.
