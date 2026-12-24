# Uno Stack, tre comandi di navigazione

Scrivi una nota. Scegli **Review** nella barra interna a **Notes**. La barra scompare insieme alla pagina, mentre i pulsanti in alto e in basso indicano entrambi **Review**. Con **Home** ritrovi la tua nota.

Apri **Draft** dalla barra inferiore. Premi la crocetta, annulla la prima volta e poi conferma. La pagina sparisce da tutte e tre le barre. Home e il nome della pagina corrente restano al loro posto perché occupano slot separati.

## Quale componente scegliere?

| Esigenza | Componente |
| --- | --- |
| Schede con la propria barra dei titoli | `tabContainer` |
| Pannello scelto da uno slider o da un valore in Data | `stackContainer` |
| Pulsanti di pagina fra comandi fissi | Slot `stackButtons` nella toolbar del frame |
| Navigazione dentro una pagina | `parentStackButtons` individua lo Stack che la contiene |
| Secondo comando fuori dal frame | `stackButtons` autonomo con riferimento al nodo Source dello Stack |

## Come si sincronizzano

La barra superiore dichiara `home,|,stackButtons,*,current`. Il frame individua lo Stack centrale. La Page fornisce Home e il nome corrente. Il menu gestisce il separatore e lo spazio flessibile.

Solo lo Stack collega `selectedPage` a `^.page`. I pulsanti seguono l’ordine dei pannelli con titolo. Home scrive `notes` nello stesso percorso Data. Ricarica l’esempio per ripristinare Draft.
