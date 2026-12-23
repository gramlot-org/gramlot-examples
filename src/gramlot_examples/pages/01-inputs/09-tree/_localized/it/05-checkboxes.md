# Caselle di controllo ad albero

## Prova

1. Seleziona **Documents** prima di aprirlo. I nodi figli caricati ereditano
   la selezione; **Catalog (lazy)** la registra senza richiedere ancora i suoi nodi figli.
2. Espandi **Documents**, poi **Catalog (lazy)**. Ora viene chiamato l'endpoint:
   **guide** e **reference** arrivano già selezionati.
3. Deseleziona **guide**. Il nodo padre mostra una selezione parziale. Osserva come
   cambia **Checked paths** senza scrivere un gestore di eventi.
4. Fai clic su **Clear checks** per scrivere una stringa vuota nell'associazione. **Required (locked on)** resta selezionato;
   **Unavailable (locked off)** resta deselezionato. Nessuna delle due caselle di controllo è modificabile.

## La dichiarazione

`storepath` punta al Data Bag contenente i nodi. `checkedPaths` è un'associazione
bidirezionale: l'albero scrive percorsi separati da virgole relativi a quel Bag e
un'applicazione può modificare lo stesso valore Data per aggiornare le selezioni.

La lista `checkedPaths` è l'unica fonte delle selezioni: a ogni rendering, queste
vengono calcolate dal testo all'indirizzo, quindi modificando il testo cambiano le selezioni e svuotandolo
si deselezionano tutte le caselle modificabili. `checkChildren=True` seleziona anche i nodi
discendenti di un percorso selezionato. Il valore predefinito è già true; qui è indicato
esplicitamente per rendere più chiara la spiegazione. Con false, ogni nodo è indipendente. Selezionare un nodo padre non recupera subito
i suoi nodi figli non ancora risolti. Espandendo Catalog viene eseguito il suo resolver `dataRemote`;
i nodi figli in arrivo seguono la lista. Alla riapertura viene riutilizzato il Bag memorizzato nella cache. Anche selezionare direttamente un ramo non risolto può avviarne il resolver.

Il Bag di esempio in `05-checkboxes_data.tytx` fornisce le didascalie. Solo l'attributo del nodo
`checked='disabled:on'` o `'disabled:off'` blocca una selezione, che non viene modificata dai clic
né dalla lista; questi nodi bloccati non sono inclusi in `checkedPaths`.
Con `checkChildren` la lista contiene i nodi selezionati senza nodi figli caricati, quindi
un ramo non risolto rappresenta sé stesso finché i nodi discendenti caricati non lo sostituiscono.
Un ramo con nodi figli caricati selezionati e deselezionati mostra una selezione mista.

L'endpoint Python fornisce solo il Bag lazy. Il componente gestisce la propagazione,
le selezioni parziali e l'associazione; l'esempio non richiede comportamenti JavaScript personalizzati.

Una stringa `checkedPaths` iniziale o aggiornata svuota le selezioni modificabili, mantenendo
`disabled:on` e `disabled:off`. Indicare nell'associazione un percorso disabilitato
non ne modifica lo stato bloccato.
