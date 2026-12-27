# Entonnoir

Affiche les étapes d'un pipeline de vente sous forme d'entonnoir.

## Essayez

Modifiez un nombre dans la colonne **Offres** : double-cliquez sur la cellule, tapez, appuyez sur Entrée. L'entonnoir se redessine avec la nouvelle largeur. Videz une cellule : cette étape disparaît de l'entonnoir ; elle n'est jamais dessinée comme zéro. Tapez `0` pour dessiner un zéro.

Les étapes conservent l'ordre des lignes. Le graphique ne les trie pas.

## Lisez les déclarations

- `frameGrid(storepath='.rows', rowMode='values')` et `chartFunnel(storepath='.rows', rowMode='values')` lisez le même Data Bag. Une modification de cellule écrit ce Bag et les deux se redessinent.
- `chartFunnel` utilise `captionField` comme nom d'étape et une mesure : `measure='deals'` le nomme.
- `seriesOptions='^.options'` contient la légende de la mesure (`Deals`) affichée dans l'infobulle.
- Une valeur négative est une erreur affichée dans la zone du graphique.
- Seul le moteur ECharts dessine un entonnoir.

## Ce que cela enseigne

Un type de graphique change la façon dont les mêmes lignes sont dessinées. Les données, la grille et les liaisons restent les mêmes.
