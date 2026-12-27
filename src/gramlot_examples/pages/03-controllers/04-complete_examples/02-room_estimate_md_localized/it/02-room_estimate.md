# Calcola una stima del soggiorno

**Prova:** Cambia camera, ospiti e notti. Segui tariffa, subtotale, sconto, totale e acconto; Prepara riepilogo acquisisce un'istantanea al clic.

Scegli Classic o Superior, da 1 a 4 ospiti e da 1 a 30 notti. Due ospiti sono inclusi;
ogni ospite aggiuntivo costa €25 a notte. Le tariffe d'esempio sono €90 e €140.

La catena è composta da sette dichiarazioni esplicite di dataFormula:

1. La scelta della camera determina la tariffa base.
2. Il numero di ospiti determina il supplemento per gli ospiti aggiuntivi.
3. Tariffa + supplemento danno il prezzo per notte.
4. Prezzo per notte × notti danno il subtotale del soggiorno.
5. Sette o più notti danno diritto a uno sconto pari al 10% del subtotale.
6. Subtotale − sconto danno il totale.
7. Il 30% del totale, arrotondato all'euro, dà l'acconto.

Con Superior, tre ospiti e sette notti, il prezzo per notte è €165,
il subtotale €1.155, lo sconto €115,50, il totale €1.039,50 e l'acconto €312.
Con sei notti non si applica lo sconto: il totale è €990 e l'acconto €297.

Le regole di obbligatorietà, minimo e massimo impediscono che le bozze rifiutate entrino nei Data accettati.
Prova con cinque ospiti o 31 notti: la bozza resta visibile e il calcolo
mantiene i valori accettati in precedenza. Correggi il campo per riprendere gli aggiornamenti.

Prepara riepilogo legge il totale corrente con `=.total` e ne salva un'istantanea.
Gli input delle formule usano `^` e reagiscono alle modifiche; il riepilogo cambia solo al clic.
Questo esempio non prenota camere né elabora pagamenti.

La Page Python riunisce i campi, la catena di calcolo e l'azione per salvare l'istantanea. Il CSS abbinato e la configurazione dell'host con raccolta abilitata sono
separati. Le brevi espressioni del browser sono visibili nelle dichiarazioni Python.

Prova tre modifiche indipendenti, partendo da Classic / due ospiti / tre notti:

- Ospiti `validate_max=4` → `6`: cinque ospiti danno un totale di €495 e un acconto di €149.
- Sconto `nights >= 7` → `nights >= 5`: cinque notti danno un totale di €405 e un acconto di €122.
- Supplemento `* 25` → `* 15`: tre ospiti danno un totale di €315 e un acconto di €95.

Le copie scaricabili modificano una regola ciascuna; anche il testo esplicativo viene aggiornato
quando ripete la regola. Ripristina i valori iniziali prima di ogni modifica indipendente.

La verifica del browser in Python su Chromium e WebKit copre la selezione, tutti e sette
i risultati, il limite tra sette e sei notti, le bozze non valide o vuote, la correzione, le istantanee al clic, le tre copie modificate e il traboccamento su dispositivi mobili. JavaScript viene sottoposto separatamente a un test smoke di mount; non sostituisce i controlli del browser in Python.

## Esamina, modifica Python, ricarica

Apri l'inspector della galleria, seleziona Data → estimate e segui subtotale, sconto, totale e acconto mentre cambi il numero di notti. Con Classic / due ospiti / cinque notti, la regola originale dà 450 / 0 / 450 / 135. In Python, modifica `nights >= 7` in `nights >= 5`, salva, attendi il ricaricamento del server di sviluppo, poi ricarica la pagina e inserisci di nuovo cinque notti. I nuovi risultati sono 450 / 45 / 405 / 122. L'inspector segue Data; non esegue una formula modificata in Source in tempo reale. Il contratto di attivazione esistente resta invariato.

**Dati di esempio:** `02-room_estimate_data.tytx` fornisce il Bag iniziale in Python e JavaScript. I valori predefiniti dell'interfaccia inizializzano lo stato della UI; i binding gestiscono le modifiche successive.
