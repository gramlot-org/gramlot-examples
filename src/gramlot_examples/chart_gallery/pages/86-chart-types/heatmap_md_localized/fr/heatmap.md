# Carte thermique

Afficher l'activité par jour de la semaine et heure.

## Essayer

Modifier un nombre dans **Événements**. La cellule de ce jour et cette heure change de couleur, et l'échelle de couleur suit le nouveau minimum et maximum des données.

Vider une cellule : ce carré reste vide, jamais coloré comme zéro.

## Lire les déclarations

- `captionField='day'` est la catégorie X et `secondCaptionField='hour'` est la catégorie Y. Les deux proviennent des lignes.
- La seule mesure `events` est la couleur de la cellule. L'échelle va de la plus petite à la plus grande valeur présente.
- La couleur de l'échelle provient de la `color` de la mesure dans `seriesOptions`.
- Deux lignes avec le même jour et la même heure constituent une erreur affichée dans la zone du graphique. Préparez une ligne par paire.
- Seul le moteur ECharts dessine une carte thermique.

## Ce que cela enseigne

La grille liste une ligne par cellule ; le graphique les arrange en deux dimensions. Aucun pivot n'est calculé.
