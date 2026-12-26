# Espressioni di binding

**Prova:** cambia il numero e confronta la larghezza CSS con il testo formattato. La presentazione cambia; il numero memorizzato mantiene il suo tipo.

Ridimensiona una barra, abilita un campo e visualizza un importo. Tutte e tre le operazioni usano gli stessi dati tipizzati: imparerai quando produrre testo e quando mantenere un booleano o un numero.

**Usa:** Source, Data, puntatori agli attributi e il formatter della pagina. Nessun Web Component né chiamata a endpoint. Le lezioni precedenti mantengono il loro ambito di rilascio.

**Prova:** inserisci 80 in Width, poi cancellalo. Attiva Draft per modificare Name. Cambia Amount e confronta il testo visualizzato con il titolo che appare al passaggio del mouse.

<details>
<summary>Altri dettagli</summary>

## Un valore, un template

Un numero diventa testo CSS usando un template dopo il puntatore:

```python
main_content.div(width="^.width:{}px")
```

Leggi `.width`, poi sostituisci `{}` nel testo dopo `:`. Il numero 38 in Data diventa la stringa CSS `38px`; Data continua a contenere 38. Il testo normale `${...}` è letterale: `width="${pixels}px"` imposterebbe quella stringa esatta senza leggere alcun valore. Per usare un altro attributo dello stesso nodo, scrivine il nome in uno slot dopo `:`, come mostrato in [c16 · Proiezione degli attributi](../03-events/03-attribute_projection.md).

## Un'espressione mantiene il tipo del risultato

```python
state.textbox(lbl="Name", id="name-input", value="^.name", readonly="^.draft:=!{}")
```

Dopo `:=` viene un'espressione JavaScript. Se Draft è false, `!{}` è true: Name è di sola lettura. Con Draft impostato su true, diventa modificabile. `:!{}` creerebbe invece del testo, che non è il risultato booleano desiderato.

Mantieni `value` come puntatore semplice: le trasformazioni con suffisso non sono consentite sul valore del widget. Non definiscono come riconvertire in Data il testo modificato.

## Prima formatta, poi applica la maschera

Per il contenuto di un paragrafo, gli attributi normali sono la scelta più chiara:

```python
main_content.p("^.amount", format="0.00", mask="Total: {} €")
```

`format` produce il testo del numero usando le impostazioni locali della pagina; `mask` racchiude quel testo. Questa pagina dichiara `locale = "it-IT"`, quindi 1234.5 viene visualizzato come `Total: 1234,50 €`.

Per un attributo come una descrizione al passaggio del mouse, usa lo stesso formatter all'interno di un'espressione:

```python
main_content.p("Amount tooltip", title="^.amount:=_F({}, {pattern: '0.00', mask: '{} €'})")
```

Il primo `{}` passa l'importo tipizzato. `'{} €'` tra virgolette è la maschera passata a `_F`; non è un altro segnaposto per un puntatore. `_F` richiama `gramlot.format` di questa pagina e non crea una funzione globale.

## Valori vuoti

Uno slot di template normale richiede un valore non vuoto. Un valore null o una stringa vuota rende null l'intero template; la destinazione applica il suo normale comportamento per i valori null. `0` e `False` sono valori validi. Usa `{?}` per consentire esplicitamente una stringa vuota, ad esempio `title="^.name:Customer: {?}"`. Questo non consente comunque i valori null.

Le espressioni ricevono valori tipizzati, compresi i valori null. Il token autonomo `mask` racchiude il testo formattato; `gramlot.format(None)` restituisce testo vuoto senza applicare la maschera.

**Esercizio:** cambia solo `readonly="^.draft:=!{}"` in `readonly="^.draft"`. **Risultato:** la checkbox ora ha l'effetto opposto; il binding del nome non cambia.

**Dati di esempio:** `06-pointer_transforms_data.tytx` fornisce il Bag iniziale in Python e JavaScript. I valori predefiniti dell'interfaccia inizializzano lo stato dell'interfaccia; i binding gestiscono le modifiche successive.

</details>
