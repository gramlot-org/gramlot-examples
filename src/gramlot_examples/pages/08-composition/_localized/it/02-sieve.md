# Crivello di Eratostene

**Prova:** premi Step per scoprire 2, poi premilo di nuovo per cancellare 4. Start esegue la stessa operazione in automatico; Pause conserva i progressi e Reset ripristina la griglia mantenendo la velocità scelta.

Questo esempio didattico trova tutti i 25 numeri primi da 1 a 100. Inizia **in pausa**.
Il limite è volutamente fisso, così la pagina può creare le sue 100 celle con un solo ciclo;
la lezione si concentra sullo stato reattivo e sulla temporizzazione, non sulla creazione dinamica della griglia.

## Prova

1. Premi **Step**: 2 diventa primo. Premilo di nuovo: 4 diventa composto.
2. Premi **Start**. La cella contornata e il messaggio spiegano l’operazione corrente.
3. Modifica **Seconds per step**: con un intervallo più breve, l’esecuzione è più veloce.
4. Premi **Pause**: i colori, la posizione corrente e i contatori restano invariati.
5. Usa **Step** per avanzare di un’operazione oppure **Start** per riprendere.
6. Premi **Reset**, anche durante l’esecuzione: la riproduzione si arresta, 1 viene escluso e
   tutte le altre celle tornano allo stato iniziale. La velocità scelta viene mantenuta.

Start e Step sono disabilitati durante la riproduzione e al termine. Pause è abilitato
solo durante la riproduzione. Reset è sempre disponibile. Una legenda, i numeri composti
cancellati, il contorno della cella corrente e il messaggio esplicativo completano i colori.

## Timer → Data Bag → binding → stato visibile

La dichiarazione Python contiene l’intero meccanismo di pianificazione:

```python
main_content.dataFormula(
    ".interval", "running ? delay : 0",
    running="^.running", delay="^.delay", _init=True)
main_content.dataController(func="step", _timing="^.interval")
```

`_timing` è espresso in **secondi**. Un valore positivo pianifica chiamate ripetute al controller;
zero le interrompe. Start imposta `.running` su true; Pause lo imposta su false. La formula
converte questi valori e la `.delay` scelta nell’intervallo del controller. Modificando
l’intervallo, il timer si riavvia. I timer del browser pianificano passaggi discreti, non
fotogrammi in tempo reale precisi; una scheda occupata o in background può ritardarli.

Sia il timer sia il pulsante Step richiamano **lo stesso metodo `Logic.step(node)`**.
L’algoritmo non deve sapere se a richiamarlo è una persona o il timer.
Il pulsante Step manuale è disabilitato durante la riproduzione, così c’è un’unica fonte di avanzamento.

Una singola operazione dell’algoritmo scrive una classificazione in Data:

```javascript
node.SET(`.cells.n${multiple}`, 'composite');
```

Ogni cella è stata creata una sola volta, con una classe associata a quel valore:

```python
grid.span(str(number),
          class_=f"^.cells.n{number}:sieve-cell sieve-{{}}")
```

Quando `sieve.cells.n4` diventa `composite`, il binding produce le classi
`sieve-cell sieve-composite`. L’aspetto è definito dal CSS. Un altro binding su
`aria_current` contorna il numero in elaborazione. **Non vengono usati query DOM, sostituzione delle celle,
ridisegno manuale o cicli di animazione CSS.** L’apparente animazione è una
sequenza di reazioni visibili alle modifiche del Data Bag.

Il framework gestisce il timer del controller e lo elimina insieme al suo nodo Source. L’esempio
non crea un `setInterval` indipendente né un meccanismo di pulizia.

## L’algoritmo e il suo stato

`reset()` crea un nuovo Bag delle classificazioni delle celle. È uno stato derivato
dall’algoritmo, non un campione di dati del server, quindi viene inizializzato dall’operazione di reset indicata.
Lo stato è esplicito:

| Dato | Significato |
| --- | --- |
| `cells.n1` … `cells.n100` | `pending`, `prime`, `composite` oppure `excluded` per 1 |
| `prime` | Numero primo i cui multipli vengono visitati; 0 prima del primo passaggio |
| `multiple` | Prossimo multiplo da cancellare |
| `current` | Cella contornata nella griglia; 0 se non ce n’è nessuna |
| `count`, `steps` | Numeri primi scoperti e operazioni dell’algoritmo completate |
| `running`, `done` | Stato di riproduzione e di completamento |
| `delay`, `interval` | Velocità scelta e intervallo effettivo del timer |
| `message` | Spiegazione dell’operazione più recente |

`step()` contrassegna un multiplo oppure trova il successivo numero in attesa e lo contrassegna
come primo. I multipli partono dal quadrato del numero primo: quelli più piccoli hanno già
un fattore primo minore. Alcuni numeri composti vengono incontrati di nuovo dai numeri primi successivi; non
è un problema, e il contorno e il messaggio mostrano comunque l’operazione. Non occorre più cancellare i numeri primi
il cui quadrato supera 100. Al completamento, il timer si arresta automaticamente.

## Leggi e riutilizza il codice

La Page Python separa `controls()`, `grid()` e `explanation()`. La corrispondente
Page JavaScript dichiara un Source equivalente. La **stessa classe Logic del browser** serve
entrambe le versioni: nel codice JS qui sotto sono mostrati `reset`, `start`, `pause` e `step`.
Non esiste un’implementazione Python nascosta dell’algoritmo né una chiamata al server a ogni passaggio.

Tutti i percorsi Data sono relativi al contesto `sieve`. I controlli e la griglia illustrano
la stessa composizione basata sul contesto usata in Color Maker. Per affiancare più istanze, rimuovi
o parametrizza anche gli ID espliciti dei pulsanti dell’esempio: il solo spostamento dei Data
non rende univoci gli ID HTML fissi.
