# Chandelier

Suivez un titre sur vingt jours de bourse.

## Essayez

Modifiez un prix dans la grille. La bougie de ce jour se déplace.

Videz une cellule : le jour disparaît du graphique. Un prix vide n'est pas un prix, il n'est jamais dessiné en tant que zéro.

## Lisez les déclarations

- Chaque ligne est une bougie. `captionField='day'` est la catégorie sur l'axe horizontal, dans l'ordre des lignes.
- `chartCandlestick` prend un attribut par mesure : `open`, `high`, `low` et `close`. Les quatre sont obligatoires : le Builder rejette l'élément sans l'un d'eux.
- `upColor` et `downColor` dans le `seriesOptions` du premier ensemble de mesures définissent les couleurs de la bougie. Sans eux, ECharts utilise les siennes.
- La grille et le graphique lisent le même `.rows` Bag, donc une modification affecte les deux.
- Seul le moteur ECharts dessine un chandelier.

## Ce que cela enseigne

Chaque attribut nomme la colonne d'une mesure. Le type de graphique ne regarde pas les noms de colonnes.
