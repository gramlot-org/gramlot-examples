# Stato del modulo

Un formlet organizza i campi. `form=True` assegna al loro scope Source un ciclo di vita locale del modulo.
Il modulo più vicino gestisce il baseline e i registri; i binding relativi rendono il blocco riutilizzabile.

1. Cambia **Mario** in **Luigi** e lascia il campo: **changed**, giallo.
2. Digita di nuovo **Mario**: **ok**, verde. Non ci sono modifiche nette da salvare.
3. Cancella Name o inserisci l’importo **-3**: **error**, rosso. Data corrente contiene il
   valore digitato anche se non supera la validazione.
4. Inserisci **-** come Amount o **not a date** come Date. Source conserva il testo
   incompleto; Data conserva l’ultimo numero/data digitato. Save resta non disponibile.
5. Inserisci il codice **taken** e lascia il campo: Save resta bloccato durante il
   controllo remoto, poi il campo mostra il rifiuto. Un codice disponibile lo cancella.
6. **Save locally** accetta l’istantanea valida corrente. **Restore** la ripristina
   senza ricreare i controlli. Ricaricando la pagina, questa istantanea locale viene scartata.

`this.formState.registers` contiene baseline, modifiche, errori, operazioni in sospeso e bozze
nei Bags sul Source del modulo. Una modifica conserva il proprio valore baseline, non solo l’ultimo
tasto premuto. `formStatus` è un self-topic che contiene un riepilogo derivato. Questo esempio
proietta tale riepilogo in `ui`, fuori da `record`, perciò le modifiche dell’interfaccia non sono modifiche al modulo.

Questo è un esempio di ciclo di vita GUI, non di persistenza su database. Annullamento/ripristino, store di moduli nidificati e conferma del salvataggio sul server appartengono a incrementi successivi.
