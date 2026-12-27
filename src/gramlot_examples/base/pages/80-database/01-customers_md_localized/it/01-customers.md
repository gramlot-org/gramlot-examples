# Clienti con diversi adapter di database

Cerca un cliente, selezionalo e controlla la località e il nome completo dello stato. Riapri l’elenco e deseleziona il cliente. In dbComboBox, Invio mantiene il testo libero; le frecce o un clic selezionano un suggerimento.

L’host Asqueel passa `auxColumns='@state.name'` direttamente, senza un aliasColumn del modello. Asqueel restituisce `_state_name`; `selected__state_name` lo scrive nei dati della pagina. Le colonne ausiliarie mostrano il cliente e lo stato con le etichette del modello. La stessa pagina Python riceve la proiezione `state_name` registrata da SQLAlchemy/Django tramite i rispettivi runner; questi provider mantengono il loro outer join nativo e l’annotazione F.

La sorgente contiene 3.200 clienti. La copia conserva tutte le righe e le sue 21 colonne fisiche. Non viene aggiunta alcuna policy di eliminazione logica né una colonna fisica con il nome dello stato. Il provider di sola lettura restituisce al massimo dieci suggerimenti.
