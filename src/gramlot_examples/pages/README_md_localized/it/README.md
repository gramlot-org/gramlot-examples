# Esempi di Gramlot

Impara il framework attuale costruendo un concetto alla volta: Source, Data,
HTML/SVG, componenti di input, binding dei Data, comportamento e contenitori. L’ordine delle lezioni segue
i prerequisiti di apprendimento, non la cronologia delle release.

## Un percorso tra le lezioni

| Argomento | Inizia da qui |
| --- | --- |
| [HTML e SVG](00-html_svg/README.md) | Tag HTML e SVG, dichiarati tramite Source. |
| [Campi e widget di input](01-inputs/README.md) | Campi più ricchi, valori tipizzati e validazione condivisa. |
| [Data e binding](02-binding/README.md) | Percorsi, valori predefiniti e valori reattivi. |
| [Logica, azioni ed eventi](03-controllers/README.md) | Formule, Logic ed eventi. |
| [RPC e scambio di Data](04-rpc/README.md) | Chiamate al server, Source remota e Data lazy. |
| [Contenitori e layout](05-containers/README.md) | Aree, schede, finestre e spazi di lavoro con tray. |
| [Menu e barre degli strumenti](05-menus/README.md) | Una gerarchia di comandi, diverse presentazioni. |
| [Grid](05-grid/README.md) | Esempi progressivi di grid Bag, dalle colonne di base a un FrameGrid completo. |
| [Editor di documenti e codice](06-editors/README.md) | Contenuto dei documenti, modifica e anteprime. |
| [Strumenti](07-tools/README.md) | Ispeziona e componi Source; Python aggiunge un IDE di esempio. |
| [Grouplet](09-grouplets/README.md) | Frammenti remoti, istanze separate e contenuti annidati. |
| [Composizione e riuso](08-composition/README.md) | Riutilizza piccoli helper con datapath diversi. |
| [Real-time](10-realtime/README.md) | Esempi di streaming e analisi del microfono in Data e nei grafici (una demo, elencata tra le demo real-time, server e AI). |

La navigazione raggruppa questi argomenti nella pagina principale: Fondamenti, Campi e input, Data, logica
e RPC, Contenitori e layout, Icone e barre degli strumenti, Grid, Grafici, Editor e strumenti, Composizione, poi le demo.

Ogni lezione spiega cosa osservare e fornisce il codice sorgente completo in Python e JavaScript.
Inizia dal piccolo esempio, modifica un valore e confronta il risultato visibile con Source e Data.
Lo stesso concetto può ricomparire in una composizione più ricca.

## Esegui un esempio qui

Leggi la lezione, poi usa il playground Gramlot incorporato. Aprilo in una scheda separata
per avere uno spazio di lavoro più ampio. Il pulsante Inspector mostra i Data e Source.
La build della documentazione esporta moduli JavaScript Page/Logic reali tramite l’esportatore
serverless standard; non esegue un server web Python dentro
Read the Docs. Il suo codice sorgente Python mostra le dichiarazioni equivalenti usate per la creazione.

Usa la galleria Python locale per gli endpoint Python, le funzionalità del filesystem e gli
esempi che richiedono un host Python attivo. Un Worker del browser può eseguire i propri
handler JavaScript esportati; non fornisce un archivio segreto né una connessione al database.

## Usa la galleria

Scegli una lezione nell’albero di navigazione. **Example** mostra la pagina in esecuzione;
**Description** descrive cosa provare. **Code** mostra il codice sorgente usato per la creazione. Trascina l’etichetta della scheda fuori dalla barra per leggere il codice sorgente in una finestra mobile.
In **Settings → Appearance → Style**, confronta Standard, Blueprint e Pillow.
Cambiare il tema di base mantiene i dati inseriti.

Chiudere un’area o cambiare scheda mantiene i controlli secondo il contratto del
contenitore proprietario. La semantica di Save/Cancel dell’applicazione rimane una questione di logica applicativa.

## Cerca un componente o estendi il framework

Consulta la [lista di controllo della copertura delle funzionalità](../../../docs/035-feature-coverage.md) per
scoprire cosa insegnano le lezioni, cosa viene solo usato e cosa manca ancora. La presenza nel
catalogo non dimostra che un esempio sia semplice o completamente testato.

- [Riferimento di widget e parametri](https://gramlot.readthedocs.io/en/latest/docs/public/345-widget-reference.html): dichiarazioni, valori predefiniti, binding e collezioni.
- [Componenti e collezioni](https://gramlot.readthedocs.io/en/latest/docs/public/340-components-and-collections-guide.html): definizioni JS, descrittori Python generati, risorse e override.
- [Menu, barre degli strumenti, frame e finestre](https://gramlot.readthedocs.io/en/latest/docs/public/350-menus-toolbars-and-windows.html): comandi condivisi e composizione delle finestre.
- [Temi e CSS](https://gramlot.readthedocs.io/en/latest/docs/public/096-themes-and-css.html): densità, palette, etichette e token condivisi.

Quando confronti un’installazione locale con questo manuale, usa versioni corrispondenti dei pacchetti core, examples e host. I resoconti storici di progettazione non fanno parte del percorso di apprendimento.

## Configurazione e utilizzo

I manuali dei server [Python](https://gramlot-py-server.readthedocs.io/en/latest/)
e [JavaScript](https://gramlot-js-server.readthedocs.io/en/latest/)
descrivono installazione e avvio. Questo pacchetto fornisce le pagine, la galleria e
il catalogo, e dipende dal core Gramlot; non contiene un server web.

Ogni lezione comune ha i file `.py`, `.js` e `.md`, oltre a eventuali `.css`. I moduli JavaScript
esportano Page e Logic; le pagine Python riutilizzano la Logic del browser. Gli endpoint,
i frammenti remoti e i metodi con nome seguono i contratti condivisi di Gramlot.

## Limiti didattici attuali

Gli esempi sono strumenti di apprendimento, non applicazioni aziendali complete. Non
forniscono criteri di autenticazione, persistenza su database o un framework per record e moduli. Verifica i requisiti degli endpoint della lezione e l’ambiente selezionato. Gli esempi JavaScript inline
richiedono anche una CSP compatibile; una distribuzione che consente solo Logic con nome deve usare Logic con nome, invece di limitarsi ad abilitare l’esecuzione inline.
