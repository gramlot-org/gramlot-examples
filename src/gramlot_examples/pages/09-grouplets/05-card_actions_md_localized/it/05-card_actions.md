# Azioni delle schede

Gestisci la consegna dell’ordine SO-1042: dodici lampade da officina per North Workshop.
La panoramica dell’ordine e della fattura fornisce il contesto; la scheda di consegna raggruppa
il contatto, la fascia oraria e le istruzioni per lo scarico, con un editor di indirizzo annidato.
Il briefing di spedizione segue gli stessi dati mentre li modifichi.

## Prova il flusso di lavoro completo

1. Apri **Azioni** in Modalità di consegna. Scegli **Consegna mattutina** e osserva
   come cambiano la fascia oraria, le istruzioni e lo stato. **Prepara nota di contatto** usa
   il contatto e il numero di telefono attuali e mostra una nota nel briefing; non invia nulla.
2. Modifica la città dell’indirizzo. Seleziona **Revisionato** e comprimi Indirizzo di consegna.
3. Scegli **Svuota** in Modalità di consegna, poi **Annulla**. Tutti i campi restano invariati.
4. Scegli di nuovo Svuota e **Conferma**. Il contatto, il telefono, la fascia oraria, le istruzioni
   e l’indirizzo annidato vengono svuotati, inclusi i campi all’interno di una scheda compressa.
5. Verifica che il riferimento dell’ordine, l’indirizzo di fatturazione, il riferimento di tracciamento,
   la nota dell’azione e lo stato di compressione/revisione rimangano invariati. Viene mantenuto anche
   il campo modificabile del riferimento dell’ordine all’interno della scheda: il suo binding punta
   al di fuori dell’ambito Data della scheda.
6. Seleziona **Ordine fatturato — blocca Svuota**. Svuota è disabilitato in entrambi i menu delle schede;
   le altre azioni del menu restano utilizzabili. Deseleziona la casella per riabilitarlo.
7. Inserisci di nuovo un indirizzo, poi usa Svuota nella scheda annidata dell’indirizzo: viene svuotata
   solo la destinazione. **Ricarica schede di spedizione** mantiene i dati correnti.

## Origine e proprietà

Python `@source shipping_card` dichiara la scheda, le sue voci ordinarie `menu()`/`menuline`
e una scheda annidata. `@source shipping_address` fornisce tutti e sei i campi dell’indirizzo.
Entrambi i metodi sono inclusi in Code, con definizioni JavaScript corrispondenti.
Il meccanismo remoto esistente carica questi frammenti; comprimere la scheda non invia RPC.

`delitem="^.canClear"` abilita la voce Svuota integrata. Una dataFormula ricava
quel booleano dalla casella della fattura. Se omesso o null, Svuota è nascosto; se false, è disabilitato.
Le voci personalizzate dell’intestazione vengono definite come un unico menu popup diretto. I menu
più in profondità nel corpo mantengono il loro comportamento ordinario.

Svuota usa la finestra di dialogo di conferma condivisa e scrive null solo attraverso i puntatori
`value` scrivibili all’interno del sottoalbero Data risolto della scheda. Non sostituisce il
Bag né legge valori dagli input del browser. I puntatori esterni, i binding di lettura `=`,
i puntatori trasformati e i dati che non sono campi vengono mantenuti. Se viene acquisito un blocco
durante la conferma, se la scheda viene rimossa o se il corpo viene sostituito da una sorgente remota,
lo svuotamento in sospeso viene annullato. Si tratta di azioni locali sulla bozza, senza operazioni
di salvataggio del modulo o del database né di eliminazione.
