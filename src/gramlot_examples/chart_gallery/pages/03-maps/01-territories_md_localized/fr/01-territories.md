# Territoires

Associez les lignes à une petite carte GeoJSON fictive et modifiez les valeurs affichées.

## Essayez

Ouvrez **Graphique** dans la barre d'outils de la grille. Ouvrez **Paramètres du graphique** pour choisir les moteurs, types et mesures compatibles. Recherchez dans la grille tandis que le graphique flottant reste ouvert : le graphique suit les lignes filtrées. Effacez la recherche pour les restaurer. Fermez et rouvrez le graphique : votre configuration est conservée.

## Lisez les déclarations

- `datapath="report"` donne à ce cadre sa propre portée d'état. Sa configuration de graphique est `report._chart`.
- `storepath=".rows"` lit les lignes dans cette portée. `rowMode="values"` dit que chaque ligne est un Bag de valeurs de champs.
- `searchOn=True` et `chart='map'` créent les contrôles de barre d'outils partagée. L'exemple ne construit pas de champ de recherche ni de bouton de graphique.
- `chart_engine` et `chart_captionField` initialisent le moteur et la catégorie. Les éditions suivantes sont conservées dans `._chart`, et non dans un objet application distinct.
- `frame.grid.struct()` et ses colonnes décrivent comment les mêmes données apparaissent dans la grille. Les déclarations numériques `dtype` fournissent l'affichage en grille typé et la recherche.
- Le TYTX adjacent contient le petit ensemble de données et la sélection de mesure initiale. Aucune base de données ou RPC personnalisé n'est nécessaire.

## Ce que cela enseigne

Ceci est une carte fictive à trois territoires. Le texte JSON se trouve dans Data ; `dataFormula` l'analyse en champ de configuration GeoJSON existant. Chaque région de ligne doit correspondre à un `properties.name`. `chart_mapValueField` choisit la mesure. Essayez les cartes 2D dans ECharts ou Plotly ; ECharts propose également la 3D géographique. Aucun service de limites ou téléchargement réseau n'est requis.
