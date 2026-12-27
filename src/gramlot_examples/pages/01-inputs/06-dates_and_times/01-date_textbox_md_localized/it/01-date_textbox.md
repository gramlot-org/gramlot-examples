# Campi data

**Prova così:** Digita domani e spostati fuori dal campo. Confronta i formati italiani lungo e breve: rappresentano la stessa data civile.

Inserisci una data di calendario o una parola come oggi o domani. I due campi condividono la stessa data civile.

**Usa:** la raccolta di input 0.3, labelbox, Data tipizzato, la lingua della pagina e la formattazione di Gramlot. Nessuna chiamata agli endpoint o motore di convalida.

<details>
<summary>Più dettagli</summary>

La lingua della pagina è `it-IT`. Fai clic su un campo per modificare la data breve; spostati fuori dal campo per visualizzare la data selezionata nel formato `format`. Prova `18/10/2026`, `oggi` e `domani`. Parole come `ieri`, `oggi` e `domani` si riferiscono a oggi nel browser, indipendentemente dalla data già presente nel campo. È possibile usare un `workdate="YYYY-MM-DD"` esplicito quando un’applicazione ha deliberatamente bisogno di un giorno di riferimento diverso.

Il valore Data è un `date` Python, trasportato come `D` TYTX; JavaScript lo rappresenta come Date a mezzanotte UTC. Rimane una data civile, indipendente dal fuso orario della pagina. `31/02/2026` non è valido e non modifica Data. Le espressioni di periodo vengono rifiutate: questo campo consente di modificare una singola data completa. Cancellare il contenuto imposta il valore a null; Escape annulla la bozza. Il controllo è innanzitutto un editor di testo; il popup del calendario del primo campo è descritto qui sotto.

Imposta i campi in sola lettura; prova le varianti di layout delle etichette da Settings (⚙) nel piè di pagina della galleria. Entrambi i controlli mantengono il contratto labelbox condiviso (`lbl_` e `box_`). Le schede non superano i 24rem.

**Dati di esempio:** `01-date_textbox_data.tytx` fornisce il Bag iniziale in Python e JavaScript. I valori predefiniti dell’interfaccia inizializzano lo stato dell’interfaccia; i binding gestiscono le modifiche successive.

</details>

Il primo campo apre anche un calendario (Alt+Down o il relativo pulsante). Il secondo usa `calendar=False` per limitare il controllo alla sola modifica del testo. Vedi **Calendario data** per la vista autonoma e il binding condiviso.
