# Points et surfaces

Comparez un treillis numérique en tant que surface, points 3D ou lignes 3D.

## Essayez

Ouvrez **Graphique** dans la barre d'outils de la grille. Ouvrez **Paramètres du graphique** pour choisir les moteurs, types et mesures compatibles. Effectuez une recherche dans la grille tandis que le graphique flottant reste ouvert : le graphique suit les lignes filtrées. Effacez la recherche pour les restaurer. Fermez et rouvrez le graphique : votre configuration est conservée.

## Lisez les déclarations

- `datapath="report"` donne à ce cadre sa propre portée d'état. Sa configuration de graphique est `report._chart`.
- `storepath=".rows"` lit les lignes dans cette portée. `rowMode="values"` indique que chaque ligne est un Bag de valeurs de champ.
- `searchOn=True` et `chart='surface'` créent les contrôles de barre d'outils partagés. L'exemple ne construit pas de champ de recherche ou de bouton de graphique.
- `chart_engine` et `chart_captionField` initialisent le moteur et la catégorie. Les modifications ultérieures sont conservées dans `._chart`, et non dans un objet d'application distinct.
- `frame.grid.struct()` et ses colonnes décrivent comment les mêmes données apparaissent dans la grille. Les déclarations `dtype` numériques fournissent l'affichage et la recherche de grille typés.
- Le TYTX adjacent contient le petit ensemble de données et la sélection de mesure initiale. Aucune base de données ou RPC personnalisé n'est nécessaire.

## Ce que cela enseigne

X et Y sont des coordonnées numériques sur un petit treillis complet ; Height est la valeur Z fournie. Comparez Surface, Scatter 3D et Line 3D avec Plotly ou ECharts. Surface affiche les échantillons fournis, non une agrégation métier.
