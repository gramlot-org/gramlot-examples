# Grouplet annidati

Modifica i dati di contatto, l’indirizzo e le note sull’accesso del sito, poi ricarica la sezione composta senza perdere la bozza.

## Perché usare qui un grouplet?

La @source esterna site_profile compone contact_fields e address_fields usando percorsi relativi. Un ricaricamento ricostruisce questi frammenti preservandone i dati modificabili.

Questo è uno scenario aziendale modificabile, con campi completi e un’anteprima aggiornata in tempo reale.
Gli stessi meccanismi tipizzati Source/Data gestiscono tutti gli input e gli aggiornamenti. Ogni metodo Python richiesto
`@source` è visibile in Code; la pagina JavaScript è equivalente.

## Prova

Modifica i dati di contatto, l’indirizzo e le note sull’accesso del sito, poi ricarica la sezione composta senza perdere la bozza. Modifica diversi campi e confronta l’anteprima. I campi di testo si aggiornano
mentre scrivi. Apri Inspector per vedere i diversi percorsi Data. Ricaricare
la pagina del browser ripristina l’esempio; in questa lezione non vengono salvati dati nel database.

## Riferimenti legacy

GenroPy `test_grouplets/01_grouplet_basics.py` mostra editor completi per indirizzi e contatti,
percorsi di valore espliciti e grouplet simultanei. Il caso annidato usa anche la lezione sulla composizione e gli ambiti relativi di `08_grouplet_edge_cases.py` e
`resources/grouplets/examples/recursive_grouplet.py`. Questi esempi usano metodi Gramlot `@source` espliciti; non dichiarano di aver portato il caricatore di risorse legacy né le schede ricorsive lazy.

## Limiti

I grouplet compongono sezioni modificabili. Da soli, non forniscono funzioni di salvataggio/annullamento dei moduli, persistenza nel database, una procedura guidata o una griglia. I pannelli qui presenti sono normali layout e CSS, non implementazioni di GroupletCard o GroupletForm.
