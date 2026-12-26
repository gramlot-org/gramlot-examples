# 6. Area di lavoro completa

Lo stesso metodo Python dichiara un menu a comparsa e una barra degli strumenti permanente. Una raccolta JS precompilata registra i valori predefiniti dei comandi; il contenuto del frame centrale gestisce i relativi messaggi a cinque campi tramite metodi Logic con nome e scritture in Data.

Prova Salva in entrambe le presentazioni, Dettagli, i binding disabilitati/nascosti, il resolver di Export, gli spaziatori fissi/elastici, un input incorporato e una barra permanente annidata. Le due azioni aggiuntive di Salva mostrano la conferma e l’acquisizione dei parametri prima di un ritardo. L’errore del resolver fa fallire deliberatamente l’endpoint; disattivalo per ripristinare il funzionamento.

Si tratta di una prova provvisoria dell’integrazione Python, non di un’API di menu stabile né di una release.
Usa il meccanismo esistente del catalogo aggiuntivo; le lezioni generali valide per tutti gli host non cambiano.

## Esamina la composizione

`document_menu` è l’elenco riutilizzabile dei comandi. Lo stesso elenco compare nelle presentazioni dell’area di lavoro. `export_menu` fornisce il contenuto caricato in modo differito. Segui il destinatario centrale per vedere dove i comandi aggiornano Data; il layout del menu non contiene lo stato applicativo.

## Etichette dei campi

`lbl` dichiara l’etichetta visibile e la associa all’input tramite il labelbox condiviso. Non occorrono né un’etichetta HTML separata né la ripetizione del nome ARIA.
