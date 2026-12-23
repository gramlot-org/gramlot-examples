# Schede ordine

Prepara un ordine per dodici lampade da officina: conferma i recapiti del cliente, verifica
l’indirizzo di fatturazione e organizza la consegna in officina. Ogni scheda delimita in modo
riconoscibile un gruppo correlato di campi. L’intestazione rimane visibile
quando i campi vengono nascosti. Il riepilogo qui sotto segue sempre gli stessi dati.

## Prova il flusso di lavoro completo

1. Modifica il nome del cliente: il titolo della scheda e il riepilogo si aggiornano insieme.
2. Correggi la città dell’officina e le istruzioni per lo scarico. L’indirizzo di fatturazione rimane
   invariato, perché ogni scheda ha il proprio datapath.
3. Dopo aver controllato ogni sezione, seleziona **Verificato** nell’intestazione delle schede
   cliente, fatturazione e consegna. La didascalia è dichiarata con `checkboxLabel="Reviewed"`.
   Il contatore indica che le tre sezioni sono state verificate. La casella esterna Consegna verificata
   modifica lo stesso stato dell’intestazione della scheda consegna.
4. Nascondi l’indirizzo dell’officina, poi la scheda principale della consegna. Riapri la scheda principale:
   l’indirizzo rimane nascosto. La freccia si attiva con Invio o Spazio; facendo clic sul titolo della scheda
   nascosta, la scheda si espande. Funziona anche la casella esterna Nascondi consegna.
5. Ricarica le schede ordine. La sorgente viene recuperata di nuovo, ma le bozze, i contrassegni di verifica
   e gli stati di visualizzazione risiedono in Data e vengono ripristinati. Nascondere le schede, da solo, non
   invia richieste.

## Sorgente e proprietà

`order_cards` restituisce la scheda cliente con i campi definiti nel codice e due schede di indirizzo/consegna
compilate da remoto. `order_delivery_fields` compone la scheda annidata dell’officina. `order_address_fields` viene riutilizzato per
fatturazione e spedizione. Tutte le definizioni Python
`@source` si trovano in Code, con una pagina JavaScript equivalente.

L’intestazione del cliente si trova in alto; quella della fatturazione a sinistra e quella della consegna
a destra. Le intestazioni laterali nascoste vengono disposte in riga. `title` usa un normale
binding: non serve alcun modello di titolo specifico per le schede. `collapsed` e `checkbox`
usano puntatori ^ scrivibili, relativi al datapath di ciascuna scheda. I parametri di sola lettura o letterali
non acquisiscono uno stato locale separato. I dati di esempio vengono inizializzati dal consueto
componente associato `_data.tytx`, con lo stesso nome.

## Riferimenti legacy e ambito

Basato su `projects/gnrcore/packages/test/webpages/gnrwdg/test_grouplet_card.py`,
in particolare test_0_plain, test_3_sides, test_4_bound_state e test_5_nested, oltre a
`gnrjs/tests/grouplet_card.test.js` e `gnrpy/tests/web/grouplet_card_test.py`.
A differenza dei percorsi di stato relativi al chiamante del sistema legacy, tutti i parametri delle schede
seguono la normale risoluzione dei datapath Gramlot. Usa collapsible/collapsed booleani, non 'closed'.

I contrassegni di verifica sono una checklist locale, non una convalida né un commit nel database. Questo
incremento non include ancora menu/Clear, documentazione in linea, useForm,
salvataggio automatico o caricamento dei profili delle risorse. Sono incrementi pianificati separatamente.
