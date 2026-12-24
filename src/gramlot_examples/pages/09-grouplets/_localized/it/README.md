# Grouplets nei flussi di modifica reali

- [Onboarding del cliente: modifica i dati del cliente](01-remote_fragment.md): Cambia il tipo di cliente, modifica i dati di contatto e torna al tipo precedente: la bozza resta disponibile.
- [Indirizzi dell’ordine: riutilizza due volte lo stesso editor](02-independent_instances.md): Modifica l’indirizzo di consegna di un ordine senza modificare quello di fatturazione.
- [Visita di assistenza: prepara un dossier del sito](03-nested_fragments.md): Modifica il contatto del sito, l’indirizzo e le note di accesso, poi ricarica la sezione composta senza perdere la bozza.

Basati sui test legacy per indirizzi/contatti e grouplet nidificati. Ogni pagina include
metodi Python @source completi, una versione gemella in JS e dati di esempio. Usa la build di sviluppo del core grouplets corrispondente. La modifica della bozza non implica il salvataggio nel database.

## Revisione dell’ordine con schede (g04)

Un dossier completo di cliente/fattura/consegna mostra le intestazioni groupletCard,
checkbox di revisione indipendenti, schede nidificate comprimibili, tutti i lati
dell’intestazione, @source condiviso per l’indirizzo e un aggiornamento remoto che
preserva la bozza. Vedi 04-order_cards.md.


## Postazione spedizioni con azioni sulle schede (g05)

Un banco di lavoro completo per le spedizioni aggiunge azioni personalizzate nel menu
dell’intestazione e l’azione Svuota con conferma.
Prova a svuotare la scheda principale e quelle nidificate, usa Annulla e verifica il
blocco della fattura; controlla che siano preservati l’ordine, la fattura, il
tracciamento e gli stati di espansione/revisione. I metodi Python @source
shipping_card e shipping_address sono inclusi in Code, insieme a una spiegazione
passo passo.


## Passaggio di consegne al cliente con guide in linea (g06)

I moduli completi per cliente, consegna e indirizzo nidificato includono guide
Markdown significative. Le istruzioni di consegna indicano il contatto/la
destinazione corrente tramite Data.
Prova l’apertura da tastiera, le guide sulle schede compresse, l’occultamento e il
ricaricamento mantenendo la bozza. I tre metodi Python @source richiesti sono
inclusi in Code.
