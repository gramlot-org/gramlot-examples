# Caricare le opzioni con una callback del browser

**Prova così:** cerca Sample 02 e scegli un risultato. La callback del browser legge un Bag locale; il codice selezionato appare in entrambi i campi senza chiamate al server.

Cerca 100 campioni casuali generati una sola volta in questa pagina. La callback legge un Data Bag senza inviare richieste al server.

**Usa:** la raccolta di input 0.3, la labelbox condivisa, i binding Source e Data e una Logic nominata del browser. Nessun endpoint o motore di convalida.

<details>
<summary>Altri dettagli</summary>

Cerca `Sample 02` per visualizzare i campioni da 020 a 029, poi scegline uno. Il secondo campo recupera la didascalia dal codice selezionato. Se cerchi di nuovo, i valori casuali non vengono rigenerati: apri `samples` nell’ispettore Data per visualizzare gli stessi 100 record.

Python dichiara il controllo e assegna un nome al suo metodo Logic del browser:

```python
fields.callbackSelect(value="^choice", callback="searchChoices", lbl="Sample")
```

Il metodo Logic riceve `(node, kw)`. `_querystring` cerca le corrispondenze; `_id` recupera il record di un codice già presente in Data. Restituisce `{rows, identifier: 'id', caption: 'name'}`. Le righe sono oggetti con codici e didascalie stringa. L’esempio li legge da un Data Bag inizializzato da un normale controller di avvio. Non servono endpoint, codice DOM scritto a mano o un secondo stato dell’applicazione.

Una callback può restituire anche una Promise. Il controllo mostra lo stato di attesa e scarta le risposte relative a ricerche superate o a controlli rimossi. Gli errori della callback appaiono sotto l’input. Si applicano le stesse regole per codice e didascalia, tastiera e bozze non valide del controllo Filtering select.

Attiva la modalità di sola lettura senza sostituire l’input; le varianti di layout delle etichette si trovano in Settings (⚙) nel piè di pagina della galleria. Entrambi i campi usano lo stesso contratto `lbl_` e `box_` dei controlli precedenti, con schede compatte e larghezze dei campi limitate.

</details>
