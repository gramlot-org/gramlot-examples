# Secteur et anneau

Afficher quatre totaux régionaux préparés comme parties d'un ensemble.

## Essayer

Ouvrir **Graphique** dans la barre d'outils de la grille. Ouvrir **Paramètres du graphique** pour choisir les moteurs, types et mesures compatibles. Rechercher dans la grille pendant que le graphique flottant reste ouvert : le graphique suit les lignes filtrées. Effacer la recherche pour les restaurer. Fermer et rouvrir le graphique : votre configuration est conservée.

## Lire les déclarations

- `datapath="report"` donne à ce cadre sa propre portée d'état. Sa configuration de graphique est `report._chart`.
- `storepath=".rows"` lit les lignes dans cette portée. `rowMode="values"` indique que chaque ligne est un Bag de valeurs de champs.
- `searchOn=True` et `chart='pie'` créent les commandes de barre d'outils partagées. L'exemple ne construit pas de champ de recherche ni de bouton de graphique.
- `chart_engine` et `chart_captionField` initialisent le moteur et la catégorie. Les modifications suivantes sont conservées dans `._chart`, pas dans un objet d'application distinct.
- `frame.grid.struct()` et ses colonnes décrivent comment les mêmes données apparaissent dans la grille. Les déclarations `dtype` numériques fournissent l'affichage et la recherche de grille typés.
- Le TYTX adjacent contient le petit ensemble de données et la sélection de mesure initiale. Aucune base de données ou RPC personnalisé n'est nécessaire.

## Ce que cela enseigne

Chaque ligne est une partie préparée d'un total. Comparer Secteur et Anneau avec ECharts ou Plotly ; Vega propose Secteur. Le filtrage change les parties affichées, pas les lignes d'origine.
