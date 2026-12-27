# Coordonnées parallèles

Comparez des voitures sur cinq axes numériques.

## Essayer

Modifiez une valeur dans la grille. La ligne de cette voiture se courbe à l'axe de cette colonne. Glissez le long d'un axe du graphique pour sélectionner les lignes qui passent par cette plage.

Videz une cellule : la ligne n'a pas de point sur cet axe, jamais zéro.

## Lisez les déclarations

- Chaque ligne est une polyligne. `captionField='car'` est son nom dans l'info-bulle.
- Chaque mesure dans `measures` est un axe vertical, nommé par sa légende dans `seriesOptions`.
- `seriesOptions` peut avoir `min` et `max` pour une mesure ; sinon l'axe suit les données.
- Le graphique et la grille lisent le même `.rows` Bag.
- Seul le moteur ECharts dessine les coordonnées parallèles.

## Ce que cela enseigne

Les axes ayant des unités différentes sont côte à côte car chacun a sa propre échelle. Le graphique montre comment les lignes se comparent, non pas la taille d'un total.
