# Les lignes comme attributs

Lisez le même type d'enregistrements depuis les attributs du nœud, avec des cellules numériques et booléennes typées.

## Essayez

Inspectez Data : la valeur de la ligne est vide et ses champs sont des attributs. Zéro et faux restent visibles.

## Lisez le code

`rowMode='attributes'` lit les champs depuis les attributs du nœud de chaque ligne. `dtype='L'`, `dtype='N'` et `dtype='B'` déclarez des entiers, des nombres et des booléens. Le format du prix ne change que l'affichage : le tri utilise toujours le nombre original. Comparez la quantité zéro et l'indicateur de disponibilité faux avec Data.

L'élément adjacent `_data.tytx` fournit les lignes d'exemple. Les cellules sont en lecture seule. Utilisez les Paramètres de la galerie pour comparer les thèmes et le mode clair/sombre. Le rechargement restaure les Data d'exemple ; ces exemples ne sont pas enregistrés sur un serveur.
