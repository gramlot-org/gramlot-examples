# Dettagli cliente

Cambia il tipo di cliente, modifica i recapiti e torna al tipo precedente: la bozza è ancora disponibile.

## Perché usare un grouplet qui?

Un parametro remoto seleziona i campi del cliente. I dati di contatto comuni restano condivisi con un'anteprima dinamica; cambiare frammento non elimina la bozza.

Questo è uno scenario aziendale modificabile, con tutti i campi e un'anteprima dinamica.
Gli stessi meccanismi tipizzati di Source/Data gestiscono tutti gli input e gli aggiornamenti. Ogni metodo Python `@source` richiesto è visibile in Code; la pagina JavaScript è equivalente.

## Provalo

Cambia il tipo di cliente, modifica i recapiti e torna al tipo precedente: la bozza è ancora disponibile. Modifica più campi e confronta l'anteprima. I campi di testo si aggiornano
mentre scrivi. Apri l'Inspector per vedere i diversi percorsi Data. Ricaricare la
pagina del browser reimposta l'esempio; in questa lezione non vengono salvati dati nel database.

## Riferimenti legacy

GenroPy `test_grouplets/01_grouplet_basics.py` mostra editor completi per indirizzi e recapiti,
percorsi di valore espliciti e grouplet simultanei. Il caso annidato usa anche la lezione sulla composizione e sugli ambiti relativi di `08_grouplet_edge_cases.py` e
`resources/grouplets/examples/recursive_grouplet.py`. Questi esempi usano metodi
Gramlot `@source` espliciti; non affermano che il caricatore di risorse legacy o le schede ricorsive lazy siano stati portati.

## Limiti

I grouplet compongono sezioni modificabili. Da soli non forniscono funzioni di
salvataggio/annullamento del modulo, persistenza nel database, una procedura guidata o una griglia. I pannelli qui sono normali layout e CSS, non implementazioni di GroupletCard o GroupletForm.
