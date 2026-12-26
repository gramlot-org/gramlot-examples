# Regole di convalida

**Prova:** lascia vuoto Name, inserisci 11 come quantità e un indirizzo email malformato. Confronta le bozze con i Dati accettati, poi imposta l’avviso email come bloccante e riprova.

Un groupBox con etichetta contiene quattro blocchi mirati, ciascuno con il proprio formlet. Condividono lo stesso Data Bag `profile`. Prova valori obbligatori, lunghezza, normalizzazione, regole condizionali, avvisi e convalida asincrona. L’icona di copia del gruppo copia il Bag `profile` accettato in formato TYTX; il menu offre anche JSON. Le bozze non valide non vengono copiate. Il pannello espandibile dei Dati accettati mostra cosa è effettivamente cambiato.

**Utilizza:** convalida condivisa degli input, condizioni Source, Logic con nome e RPC tipizzato. L’endpoint viene eseguito anche nel Worker serverless. Nessun database né servizio di salvataggio dei moduli.

<details><summary>Ulteriori dettagli</summary>

```python
group = main_content.groupBox(datapath="profile", copy=True, lbl="Profile")
fields = group.formlet(lbl_position="L")
fields.textbox(value="^.code", validate_case="upper", validate_regex="(?:^[A-Z]{2,6}$)")
fields.textbox(value="^.email", validate_email=True, validate_email_iswarning="^.strict:=!{}")
fields.textbox(value="^.nickname", validate_call="checkNickname")
fields.textbox(value="^.remote_name", validate_remote="check_name")
```

Svuota Name o Appointment per verificare i valori obbligatori. Scrivi più di 40 caratteri in Notes. Delivery accetta una scelta dall’elenco e non può essere vuoto. Il groupBox dichiara `datapath="profile"` una sola volta; il suo formlet lo eredita e i campi usano puntatori `^.field` relativi. Il formlet allinea automaticamente a sinistra le etichette, senza larghezze fisse.

Prova `abc` in Code: il valore accettato diventa `ABC`. Svuota il valore di fallback: diventa Guest. Quantity rifiuta i valori fuori dall’intervallo 0–10. Un’email malformata viene accettata con un avviso, a meno che l’interruttore di blocco non sia attivo. La condizione di lunghezza legge il parametro `validate_enabled` risolto come `enabled`.

Il callback locale riserva `admin`. L’endpoint riserva `taken` e normalizza in maiuscolo i nomi accettati. Restituisce un risultato di convalida; non scrive in Data. Mentre una richiesta è in sospeso, Data conserva il suo ultimo valore. Se modifichi di nuovo i dati, cambi le regole o rimuovi il campo, la vecchia risposta diventa obsoleta. Timeout ed errori di trasporto rifiutano il valore candidato.

`validate_onAccept` viene eseguito dopo la scrittura in Data. `validate_onReject` vede il candidato rifiutato mentre Data contiene ancora il valore precedente. La Logic con nome riceve `(node, {value, result, validations, userChange, ...parameters})`; le condizioni e i corpi inline di piccole dimensioni devono provenire da Source attivato. La sintassi completa è documentata nella guida ai componenti core.

**Dati di esempio:** `04-validation_engine_data.tytx` fornisce il Bag iniziale in Python e JavaScript. I valori predefiniti dell’interfaccia inizializzano lo stato dell’interfaccia; i binding gestiscono le modifiche successive.

</details>

## Confronto tra le varianti

| Blocco | Cosa modificare | Cosa osservare |
| --- | --- | --- |
| Obbligatorietà e intervalli | Svuota Name o Date; inserisci 11 come quantità; scrivi una nota lunga | Valori obbligatori, lunghezza e limiti dei valori tipizzati |
| Normalizzazione | Inserisci `abc`; svuota il valore di fallback | `ABC` e `Guest` diventano i valori accettati |
| Avvisi e condizioni | Modifica entrambi gli interruttori, poi riprova i campi | Lo stesso candidato può generare un avviso o essere rifiutato in base a Data |
| Callback e remoto | Prova `admin` e `taken`, poi inserisci nomi validi | Callback locali e controllo server in sospeso |

`main` compone questi blocchi. Ogni metodo mostra solo quella famiglia di dichiarazioni;
`accepted_values` ne mostra i risultati condivisi. Sono convalide dei campi al di fuori
di una sessione del modulo; la lezione sullo stato Form mostra bozze, errori e salvataggio gestiti dal modulo.
