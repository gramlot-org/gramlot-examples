# HTML e componenti

**Prova:** modifica uno qualsiasi dei tre nomi. Condividono `customer` nel Data Bag.
Usa uno dei due pulsanti **Cancella nome**: entrambe le dichiarazioni aggiornano lo stesso valore.

## Due modi per dichiarare un controllo

| Tag HTML | Componente Gramlot |
| --- | --- |
| `input(type="text", value="^customer")` | `textbox(value="^customer")` |
| `html_button("Clear", connect_onclick="this.SET('customer', '')")` | `button("Clear", action="this.SET('customer', '')")` |

Un tag HTML espone un elemento del browser. Un componente aggiunge un'interfaccia Gramlot per
comportamenti come la convalida, lo stato del campo o le opzioni dei comandi. Usa il prefisso
`html_` quando il nome HTML selezionerebbe altrimenti un componente, come nel caso di
`html_button` e `button`. `input` è già il nome del tag HTML.

Entrambi si definiscono in Source. Entrambi possono collegarsi ai dati. Il codice
dell'applicazione non legge il DOM per copiare i valori da un controllo all'altro.

## Etichette e stili sono condivisi

Apri **Opzioni** e modifica la posizione dell'etichetta. Il primo input HTML e la prima
casella di testo usano lo stesso meccanismo `lbl` e `lbl_position`: un labelbox avvolge il
controllo. Le etichette non sono esclusive dei componenti.

Gli attributi di stile si possono scrivere separatamente: `width="100%"`, `padding="8px"`,
`color="..."`. `lbl_` si applica all'etichetta, `box_` al contenitore e `box_l_` / `box_c_`
ai contenitori dell'etichetta e del controllo. Qui `box_c_width="100%"` consente al controllo di usare
lo spazio disponibile.

Disattiva **Aggiorna durante la digitazione**, modifica un nome e poi esci dal campo. I dati
cambiano con `change` invece che a ogni pressione di tasto. **Sola lettura** impedisce di digitare, ma
non blocca gli aggiornamenti dei dati, quindi entrambi i pulsanti Cancella aggiornano comunque i campi.

## Leggi il codice

`main` compone il confronto. `html_controls`, `components` e `options` costruiscono
una parte ciascuno. La seconda casella di testo mantiene il test originale di associazione a due componenti;
l'input HTML aggiunge il confronto senza creare un secondo record.

`01-textbox_data.tytx` fornisce il cliente di esempio. `default` inizializza solo
le opzioni dell'interfaccia. Questa pagina introduce i componenti; le lezioni sulla convalida e sui pulsanti
ne mostrano separatamente il comportamento più ricco.
