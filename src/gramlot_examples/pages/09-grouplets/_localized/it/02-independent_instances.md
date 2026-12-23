# Editor di indirizzi indipendenti

Modifica l’indirizzo di consegna di un ordine lasciando invariato l’indirizzo di fatturazione.

## Perché usare un grouplet qui?

Un metodo @source address_fields crea due editor completi sotto i percorsi distinti order.billing e order.shipping. Le anteprime di routing seguono i Data senza ulteriori chiamate RPC.

Questo è uno scenario aziendale modificabile, con tutti i campi e un’anteprima in tempo reale.
Gli stessi meccanismi tipizzati Source/Data gestiscono tutti gli input e gli aggiornamenti. Ogni
metodo Python `@source` richiesto è visibile in Code; la pagina JavaScript è equivalente.

## Prova

Modifica l’indirizzo di consegna di un ordine lasciando invariato l’indirizzo di fatturazione. Modifica diversi campi e confronta l’anteprima. I campi di testo si aggiornano
mentre scrivi. Apri l’Inspector per vedere i percorsi Data distinti. Ricaricando la
pagina del browser si ripristina l’esempio; in questa lezione non viene salvato nulla nel database.

## Riferimento legacy

GenroPy `test_grouplets/01_grouplet_basics.py` mostra editor completi per indirizzi e contatti, percorsi di valore espliciti e grouplet simultanei. Il caso annidato
usa anche la lezione sulla composizione e gli scope relativi di `08_grouplet_edge_cases.py` e
`resources/grouplets/examples/recursive_grouplet.py`. Questi esempi usano metodi
Gramlot `@source` espliciti; non affermano che siano stati portati il loader delle risorse legacy o le schede ricorsive lazy.

## Limiti

I grouplet compongono sezioni modificabili. Da soli non forniscono funzioni di salvataggio/annullamento del modulo,
persistenza nel database, una procedura guidata o una griglia. I pannelli qui sono normali elementi di layout e CSS, non implementazioni di GroupletCard o GroupletForm.
