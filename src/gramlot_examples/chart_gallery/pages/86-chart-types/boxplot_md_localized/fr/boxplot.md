# Diagramme en boîte

Comparez la distribution des scores de cinq équipes.

## Essayez

Modifiez une statistique dans la grille. La boîte de cette équipe change.

Réduisez une ligne, par exemple un Q1 au-dessus de la médiane : le graphique affiche une erreur qui nomme l'équipe.

Videz une cellule : l'équipe disparaît du graphique.

## Lisez les déclarations

- Chaque ligne est une boîte. `captionField='group'` est la catégorie sur l'axe horizontal.
- `chartBoxplot` prend un attribut par statistique : `min`, `q1`, `median`, `q3` et `max`. Ici, ils nomment les colonnes `minimum`, `q1`, `median`, `q3` et `maximum`. Les cinq sont obligatoires.
- Le graphique ne calcule pas les statistiques. Les données brutes ne sont pas acceptées : l'hôte fournit les cinq valeurs par boîte.
- La grille et le graphique lisent le même `.rows` Bag, donc une modification atteint les deux.
- Seul le moteur ECharts dessine un diagramme en boîte.

## Ce que cela enseigne

Un diagramme en boîte est tracé à partir de valeurs de synthèse. Les calculer à partir d'échantillons bruts appartient en amont du graphique.
