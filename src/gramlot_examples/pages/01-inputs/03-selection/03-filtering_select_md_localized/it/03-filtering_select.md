# Cerca in un elenco e seleziona un valore

**Prova:** cerca una dicitura di consegna e selezionala. Il secondo campo si aggiorna; la visualizzazione mostra il relativo codice invece della dicitura.

Cerca una dicitura e memorizzane il codice. Due campi condividono la stessa scelta e lo stesso elenco.

**Usa:** la raccolta di input 0.3, labelbox condiviso e i binding Source e Data. Non servono endpoint né un motore di convalida.

<details>
<summary>Maggiori dettagli</summary>

Digita `Exp`, poi premi Invio o fai clic su **Express**. Data memorizza `express`, mentre entrambi i campi mostrano **Express**. Il pulsante con la freccia apre tutte le opzioni; usa Su/Giù per spostarti e Invio per selezionare. Esc ripristina la dicitura confermata. Se svuoti il campo e poi lo abbandoni, viene scritto null. Una dicitura sconosciuta rimane una bozza non valida e non sovrascrive Data.

`values="^choices"` legge da Data coppie `code:Caption` separate da virgole. Quando questo valore viene aggiornato, le opzioni vengono ricaricate. `filteringSelect` è un componente; il semplice `select` rimane l’elemento HTML nativo.

```python
fields.filteringSelect(value="^choice", values="^choices", lbl="Delivery")
```

Attiva la modalità di sola lettura senza sostituire l’input; le varianti di layout delle etichette si trovano in Settings (⚙), nel piè di pagina della galleria. Entrambi i campi usano lo stesso contratto `lbl_` e `box_` dei controlli precedenti, con schede compatte e larghezze dei campi limitate.

**Dati di esempio:** `03-filtering_select_data.tytx` fornisce il Bag iniziale in Python e JavaScript. I valori predefiniti dell’interfaccia inizializzano lo stato UI; i binding gestiscono le modifiche successive.

</details>
