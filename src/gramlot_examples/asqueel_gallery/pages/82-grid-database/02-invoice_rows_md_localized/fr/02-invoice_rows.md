<a id="ge-db-grid-03"></a>
# Grille sur une requête de base de données

> **Ce que vous apprenez** — Mettez le résultat d'une requête serveur dans Data et affichez-le dans une grille : `dataRpc` → `.selection` → grille liée à `.selection.rows`.

La page lit `invc.invoice_row` à partir de la copie en lecture seule de `test_invoice_pg_xl`
(60 179 factures, 410 429 lignes de facture) via le modèle Asqueel existant.

## Trois étapes

1. **`dataRpc`** appelle le point de terminaison `load_rows` au démarrage de la page, quand
   **Nombre maximal de lignes** change (`limit="^.limit"`) et quand **Recharger** se déclenche `.reload`.
   Le point de terminaison exécute une requête et retourne un Bag : `rows`, `count` et `requested`.
2. **`.selection`** reçoit ce Bag (`result_path=".selection"`). La barre d'état
   se lie à `.selection.requested` et `.selection.count`.
3. **La grille** est un `frameGrid` avec `storepath=".selection.rows"`. Chaque enregistrement est
   une ligne dont les champs sont des attributs de nœud (`rowMode="attributes"`).

Les colonnes proviennent des relations de la ligne de facture : le nom et l'état du client suivent
`@invoice_id.@customer_id`, le numéro et la date de facture suivent `@invoice_id`, le code produit et la description suivent `@product_id`. La quantité, le prix unitaire et le total sont les valeurs de ligne de facture stockées.

## Données résidentes

Toutes les lignes renvoyées restent dans le navigateur. Le défilement n'affiche que la partie visible ; la recherche et le tri multi-colonnes fonctionnent sur chaque ligne chargée sans nouvelle requête. Choisissez entre 100 et 100 000 lignes (par défaut 1 000) pour voir comment la taille de la sélection change lors du chargement et de la recherche. Un échec de rechargement signale l'erreur et conserve la dernière sélection.

## Lisez le code

Dans **Code**, choisissez une langue et suivez les trois mêmes éléments. La grille se lie aux lignes, sa barre d'outils inférieure affiche le nombre chargé, et le point de terminaison lit le nombre d'enregistrements demandé. La requête suit les relations client et produit sur le serveur. Le tri et la recherche opèrent sur les lignes déjà chargées.
