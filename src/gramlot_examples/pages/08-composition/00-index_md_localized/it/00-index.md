# Composizione e riuso

Le pagine Python sono normale codice Python. Metodi, funzioni, importazioni e cicli ti permettono di creare un’interfaccia utile con blocchi piccoli e leggibili. Le pagine JavaScript usano lo stesso modello di composizione, con funzioni e importazioni di moduli. Apri **Grouplets** per esplorare gruppi riutilizzabili di widget.

Inizia con **Color Maker: un blocco, tre contesti**. Crea tre volte un editor RGB: per lo sfondo, il testo e l’ombra. Ogni istanza riceve un `datapath` diverso; il blocco conosce soltanto percorsi relativi come `^.red` e `.rgb`.

## Cosa rende riutilizzabile un blocco?

- Passa alla funzione il nodo Source genitore: determina dove si trova il blocco.
- Collega i valori locali con percorsi relativi: il genitore determina quali Data usa.
- Passa come argomenti le differenze visibili, per esempio un titolo e i valori iniziali.
- Evita ID DOM fissi e percorsi Data assoluti all’interno del blocco.

Percorsi dati diversi producono valori indipendenti. Lo stesso percorso dati condivide deliberatamente i valori. Nessuno dei due casi crea un nuovo tipo di widget o richiede la registrazione di una collection.
Una collection serve quando aggiungi nuovi componenti di runtime, non semplicemente per riutilizzare una funzione che crea nodi Source esistenti.

## Spostare un metodo in un modulo

Estrai `color_rgb(self, pane, title, rgb)` da Color Maker e spostalo in
`mywidgets.py`, rimuovi `self` e lascia invariato il corpo. Poi usa il normale codice Python:

```python
from gramlot import Page as BasePage
from mywidgets import color_rgb

class Page(BasePage):
    def main(self, root):
        for name in ("first", "second", "third"):
            color_rgb(root.section(datapath=name), name, (128, 128, 128))
```

`mywidgets` deve essere importabile nell’ambiente server Python, come qualsiasi altro
modulo Python. È codice del progetto, non un modulo distribuito con Gramlot. L’ambiente include la collection `inputs` usata da questo helper; la pagina
non deve ripetere quella dichiarazione. Se riutilizzi anche l’aspetto di Color Maker, includi il relativo CSS tra le risorse della pagina.

In JavaScript, esporta la funzione equivalente `colorRgb(pane, title, rgb)` da un
modulo e importala nel modulo Page. Mantieni esplicite anche le dipendenze dalla collection e dal CSS. Non serve alcuna classe Logic personalizzata nel browser: slider esistenti, binding, una dataFormula e la breve azione del pulsante Random ne forniscono il comportamento.

In Color Maker, la palette flottante gestisce la selezione e la sua unica azione Random.
L’helper RGB estratto non ne ha bisogno: riceve ancora soltanto il genitore, il titolo
e i canali iniziali. La pagina completa carica anche `layout` per `floatingPane`.

## Animare lo stesso modello reattivo

**Sieve of Eratosthenes** aggiunge il tempo al modello: un timer del controller richiama un passaggio dell’algoritmo, che aggiorna Data, e i binding aggiornano la griglia. Il passaggio manuale e la riproduzione temporizzata richiamano lo stesso metodo. Start, Pause e Reset rendono visibile questa separazione; la lezione spiega l’intervallo del timer e il suo ciclo di vita.
