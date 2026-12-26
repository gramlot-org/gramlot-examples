# Gruppi di colonne e altezze delle righe

Raggruppa le colonne, visualizza note su più righe e ridimensiona le singole righe.

## Provalo

Trascina il bordo di una colonna o il bordo del numero di una riga. Sposta le colonne tra le posizioni visive: manterranno l’appartenenza al gruppo.

## Leggi il codice

`struct().colgroup(...)` dichiara i gruppi di colonne con nome. I colori usano le variabili del tema. La colonna delle note usa `white_space='pre-wrap'`. `rowHeaders=True` genera i numeri delle righe; `rowResize=True` consente di modificare l’altezza delle singole righe. Trascina il bordo di una colonna per modificarne la larghezza nella struct Data, oppure trascina la colonna per spostarla: manterrà l’appartenenza al gruppo originale. Trascina il bordo inferiore del numero di una riga per modificarne l’altezza; fai doppio clic per ripristinarla.

Il componente `_data.tytx` adiacente fornisce le righe di esempio. Le celle sono di sola lettura. Usa le impostazioni della galleria per confrontare i temi e la modalità chiara/scura. Ricaricando la pagina vengono ripristinati i dati di esempio; questi esempi non salvano i dati su un server.
