# Graphiques · Types de valeur et de graphique

> **Ce que vous apprenez** — Affichage d'une valeur unique ou d'une forme de données autre que des lignes, avec un élément de graphique qui dispose de ses propres paramètres.

## Commencez ici

- **Jauges:** une valeur sur un cadran à aiguille, un anneau de progression ou un arc en demi-cercle. Modifiez la valeur, la plage, les seuils, le masque et la présentation, et observez les mêmes données piloter chaque jauge.
- **Entonnoir:** étapes du pipeline dans une mesure, dans l'ordre des lignes.
- **Radar:** un polygone par ligne, un axe par mesure.
- **Coordonnées parallèles:** une polyligne par ligne, un axe vertical par mesure.
- **Carte thermique:** deux catégories et une mesure comme couleur de cellule.
- **Sankey:** liens d'une colonne source vers une colonne cible, avec détection de cycles.
- **Chandelier:** une chandelle par ligne à partir de l'ouverture, du maximum, du minimum et de la clôture.
- **Boîte à moustaches:** une boîte par ligne à partir du minimum, q1, médiane, q3 et maximum.
- **Treemap:** un Bag imbriqué de département, équipe et article de coût sous forme de rectangles imbriqués, avec exploration détaillée.
- **Sunburst:** le même Bag imbriqué sous forme d'anneaux concentriques.
- **Lorsqu'un graphique ne peut pas être dessiné:** supprimez une colonne dont le graphique a besoin et lisez l'avis qui la remplace, avec Plus d'infos.

Les neuf pages de graphique utilisent un élément par type de graphique, tel que `chartFunnel` ou `chartCandlestick` (moteur ECharts). Chaque élément est `chartView` avec un `chartType`; ses attributs sont les colonnes que le type lit, et un élément manquant est rejeté par le Builder. Chaque page place une grille modifiable à côté du graphique sur le même Bag Data, de sorte que l'édition d'une cellule met à jour le graphique. Treemap et sunburst lisent un Bag imbriqué avec `rowMode='attributes'`.

## Comment la jauge diffère des éléments de graphique

Les éléments de graphique, `chartView` et `chartPane` dessinent les lignes d'une réserve. La jauge dessine les données vers lesquelles elles pointent : la valeur du nœud est la valeur, écrite comme un pointeur Data tel que `^.cpu.load` ou `^.cpu.load?percent`. Elle ne réécrit rien.

Cette famille est expérimentale. Tout ici se trouve dans la `charts` collection du noyau, que le serveur fournit à chaque page.
