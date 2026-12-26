# Editor visuale con assistente

L’editor visuale della famiglia Tools, con una chat sulla destra. Descrivi a parole
una modifica, per esempio «aggiungi un formlet con nome ed email». Per prima cosa
l’assistente valuta l’intera richiesta, consulta le sezioni pertinenti dei manuali
di Gramlot, poi applica un’operazione Source alla volta. L’editor convalida ogni
operazione. Prima del passaggio successivo, l’assistente vede il risultato
effettivo. Se un’operazione viene rifiutata, Source resta invariato.

Seleziona prima un nodo per impostarlo come destinazione predefinita. Una modifica
manuale durante una richiesta interrompe le operazioni successive. Ogni richiesta
consente al massimo dodici modifiche e otto letture manuali. La chat accetta solo
testo; non esegue script né salva file.

Il riquadro della chat è accanto all’editor visuale. Il suo PageStore invia ad
Anthropic il Source corrente, la selezione e i metadati dei widget. L’editor
riceve ogni modifica richiesta tramite un percorso Data associato. La chiave API
rimane sul server.

Quando il server imposta `GRAMLOT_AI_MODELS`, vengono offerti solo quei modelli e qualsiasi
altro modello viene rifiutato. Nella galleria pubblica ogni sessione della pagina
ha un limite di richieste. Senza una chiave API, la lezione mostra «Gli esempi di
IA non sono configurati su questo server».
