# Stato e cliente

Modifica State dopo aver scelto un Customer. Una condizione rigida mantiene la selezione precedente e mostra un errore; una condizione flessibile è una preferenza. I parametri sono binding reattivi a Data. Passa l’etichetta di State tra Full name e Code: caption_field aggiorna l’etichetta mantenendo la chiave selezionata.

**Testo libero o cliente** è un `dbComboBox`: il suo valore è il testo stesso. Con Invio mantieni il testo libero; con le frecce o un clic scegli un suggerimento dalla stessa tabella dei clienti e `selected_suburb` copia la località di quel cliente in Data.

L’host fornisce un servizio di selezione Asqueel in sola lettura per il database PostgreSQL Invoice. I due controlli `dbSelect` e la chiamata `dbComboBox` usano lo stesso endpoint `dbSelect`. I valori selezionati e le didascalie appartengono al ramo Data `selection` di questa pagina.
