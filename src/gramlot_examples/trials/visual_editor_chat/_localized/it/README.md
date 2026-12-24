# Prova della chat nell’editor Visual Source

ID documento: **GE-TRIAL-VISUAL-CHAT**. Aggiornato: **2026-11-06**.

<a id="ge-trial-visual-chat-001"></a>
## 001 · Ambito ed esecuzione

Questa prova locale, basata principalmente su Python, integra l’editor visuale attuale con Gramlot
ChatPane e ChatPageStore. Usa la composizione estratta del core VisualEditor e viene eseguita nella gallery reale.
L’editor generico della gallery resta utilizzabile anche senza configurare un provider. La prova usa il
canale WebSocket di Uvicorn e i modelli attivi indicati da Anthropic.

Con le directory sorgente corrispondenti di core, adapter ed esempi su PYTHONPATH,
le dipendenze JS installate e il core compilato, esegui da gramlot-examples:

```sh
python scripts/serve_visual_chat.py --port 50787 --gramlot-docs /path/to/gramlot/docs_llm --anthropic-secret-ref 'op://vault/item/field'
```

Il launcher legge i dati di 1Password solo nel proprio ambiente di processo. In alternativa,
fornisci ANTHROPIC_API_KEY nell’ambiente del launcher. L’SDK Anthropic serve
solo per questa prova. Il launcher prepara la gallery reale e aggiunge il PageStore della sua applicazione alla
pagina dell’editor. Il core gestisce il comportamento e gli stili dell’editor; non viene copiata alcuna implementazione.
Aggiungi --python-page /percorso/assoluto/page.py per la bozza Python confermata e la
modalità Save. Questo abilita remote_edit solo per il file mappato; le modifiche del modello da sole
non scrivono né eseguono il file.

<a id="ge-trial-visual-chat-002"></a>
## 002 · Contratto di modifica

Quando si preme Send, l’editor fornisce Source limitato alla pagina corrente, la selezione e i metadati dei widget. Ogni operazione dello strumento viene convalidata su un Source separato e applicata tramite le API esistenti di Source e dell’editor. Prima del passaggio successivo del modello, un acknowledgement restituisce al provider il risultato effettivo e il Source aggiornato. La
canvas, l’albero Source e le proprietà seguono immediatamente ogni nodo modificato selezionato.
Se una proposta viene rifiutata, Source resta invariato e il modello può correggerla.
Una modifica manuale o un’operazione New/Open durante l’esecuzione interrompe le operazioni successive. Sono consentite al massimo 12 operazioni per istruzione. Le modifiche precedenti completate con successo restano anche in caso di errore;
non è previsto il rollback dell’intera richiesta né una cronologia persistente della conversazione.

Questa prova circoscritta accetta istruzioni testuali, widget visuali, testo letterale,
attributi scalari e binding ordinari. Gli script e gli handler generati e gli allegati non sono supportati. Le credenziali restano lato server; per l’operazione di modifica richiesta, Source corrente e metadati dei widget vengono inviati ad Anthropic.

<a id="ge-trial-visual-chat-003"></a>
## 003 · Verifica della prova originale (resoconto storico)

I 25 test dell’editor, un controllo aggiuntivo dei metadati tipizzati e 49 test Python superano l’esecuzione nelle worktree di integrazione. I tre
test degli acknowledgement verificano l’attesa, le risposte duplicate o obsolete, i feedback di rifiuto,
il completamento e l’interruzione in caso di modifica manuale. Una richiesta dal browser reale ha creato
progressivamente un’intestazione, un tabContainer, un formlet con titolo e tre campi associati.
Una seconda richiesta ha modificato il testo e il colore dell’intestazione e l’etichetta di un campo, mantenendo
i binding. La coda iniziale senza acknowledgement ha messo in evidenza un percorso del modello non valido ed è stata
sostituita dall’attuale ciclo di feedback per operazione. Due test di upload dell’adapter superano pytest-asyncio in un ambiente di test temporaneo.
Le modifiche via WebSocket sono state verificate. Dopo che la prova reale ha rivelato un conteggio delle colonne sotto forma di stringa, sono stati forniti i tipi completi dei parametri e i metadati di presentazione comuni; la prova ripetuta ha confermato colonne=2 come numero intero e due colonne visuali. L’accettazione del responsabile, il packaging riutilizzabile e la successiva integrazione dell’inspector restano in sospeso. Non è stato pubblicato né distribuito nulla.

<a id="ge-trial-visual-chat-004"></a>
## 004 · Documentazione basata sugli argomenti

La chat ora riceve un catalogo di argomenti e documenti e può richiedere un indice dei contenuti o una sezione specifica tramite read_gramlot_doc. Legge i docs_llm corrispondenti dalla directory esplicita --gramlot-docs e dalla checkout corrente degli esempi.
Il catalogo comprende 11 argomenti e 13 documenti; i commenti nei blocchi di codice sono esclusi dai titoli delle sezioni. Lo stato del documento, gli anchor e gli hash accompagnano i risultati.
Sono consentite otto ricerche per richiesta, indipendentemente dal limite di dodici modifiche. I risultati delle ricerche persistono tra gli acknowledgement del browser; una ricerca non riuscita restituisce un errore correggibile senza modificare Source. Non è possibile leggere percorsi o URL arbitrari.
Per l’elenco aggiornato degli argomenti e la mappa dei documenti, vedi GE-040.

Ricerca verificata con un provider reale il 2026-11-01: sono stati letti components/Contents e la sezione
085 · Formlet, groupBox and switch prima che tre modifiche confermate creassero il formlet a due colonne e i campi associati richiesti. La prova locale è in esecuzione sulla porta 50788; il documento precedente sulla porta 50787 non è stato riavviato.


<a id="ge-trial-visual-chat-005"></a>
## 005 · Bozza di codice condivisa tra pagine

L’editor riutilizzabile accetta code_document/codeDocument con il linguaggio esplicito
python o javascript. La modalità Chat Code usa edit_code e conferma replace_code;
non salva né esegue mai la bozza. La sintassi delle bozze Python viene controllata prima
dell’invio; ogni host convalida nuovamente il linguaggio al momento del salvataggio esplicito. Il servizio attuale del provider/PageStore è ospitato in Python. L’editor JavaScript usa lo stesso protocollo di bozza nel browser, ma Node/Bun non offrono ancora un PageStore per la chat attivo.

Verifiche: 33 test condivisi dell’editor, 26 controlli Python connessi e 37 test dell’adapter
su ciascun runtime JavaScript. Il salvataggio dal browser e l’esecuzione dell’anteprima salvata funzionano su Node e Bun; una revisione obsoleta proveniente da una seconda sessione viene rifiutata, mantenendo la relativa bozza. In questa esecuzione non è stata effettuata una richiesta reale al provider per JavaScript.


<a id="ge-trial-visual-chat-consolidation"></a>
## Integrazione della base comune — 2026-11-01

L’editor riutilizzabile e il supporto opzionale sono integrati in locale. Le osservazioni precedenti ottenute con un provider reale appartengono alla prova originale; questa integrazione consolidata verifica gli acknowledgement del provider e la ricerca nella documentazione con fixture, non con una richiesta live a pagamento. I risultati dei test di regressione di core e adapter sono registrati in GC-070 e PORT-0029.
Il launcher mantiene il resto della gallery in sola lettura anche quando un documento dell’editor Python è configurato come scrivibile. L’integrazione dell’inspector resta un’attività futura.
Questa integrazione non comprende pubblicazione, distribuzione o caricamento su TestFlight.


<a id="ge-trial-visual-chat-006"></a>
## 006 · Lezione della gallery e configurazione ospitata — 2026-11-06

La lezione `ai-02` del catalogo della gallery Advanced (`advanced_gallery/pages/93-ai/02-visual_editor.py`)
integra l’editor con questa chat e usa `SourceAssistantStore` come PageStore.
I documenti degli esempi di `documentation.json` ora usano percorsi relativi al pacchetto e vengono
letti da `gramlot_examples` installato; i percorsi precedenti nella checkout `docs_llm`
non esistevano e bloccavano l’avvio del launcher.

`get_assistant` richiede `ANTHROPIC_API_KEY` e `GRAMLOT_DOCS_ROOT`; in loro assenza
la lezione mostra “Gli esempi di AI non sono configurati su questo server.” `GRAMLOT_AI_MODELS`
limita i modelli disponibili; il PageStore rifiuta ogni altro modello prima di chiamare
il provider. `GRAMLOT_AI_MAX_MESSAGES` conteggia le istruzioni dell’editor per ogni sessione di pagina.
Vedi la sezione 955 di GE-010 e la sezione 030 di GE-040.
