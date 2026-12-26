# Points de dispersion

Comparer des observations numériques sans regroupement ni ajustement de modèle.

## Essayer

Ouvrir **Graphique** dans la barre d'outils de la grille. Ouvrir **Paramètres du graphique** pour choisir les moteurs, types et mesures compatibles. Rechercher dans la grille tandis que le graphique flottant reste ouvert : le graphique suit les lignes filtrées. Effacer la recherche pour les restaurer. Fermer et rouvrir le graphique : votre configuration est conservée.

## Lire les déclarations

- `datapath="report"` donne à ce cadre son propre domaine d'état. Sa configuration de graphique est `report._chart`.
- `storepath=".rows"` lit les lignes dans ce domaine. `rowMode="values"` indique que chaque ligne est un Bag de valeurs de champ.
- `searchOn=True` et `chart='scatter'` créent les commandes de barre d'outils partagée. L'exemple ne construit pas de champ de recherche ni de bouton de graphique.
- `chart_engine` et `chart_captionField` initialisent le moteur et la catégorie. Les modifications ultérieures sont conservées dans `._chart`, pas un objet application distinct.
- `frame.grid.struct()` et ses colonnes décrivent comment les mêmes données apparaissent dans la grille. Les déclarations numériques `dtype` fournissent l'affichage en grille typé et la recherche.
- Le TYTX adjacent contient le petit ensemble de données et la sélection de mesure initiale. Aucune base de données ni RPC personnalisé n'est nécessaire.

## Ce que cela enseigne

Chaque ligne est une paire observée. X est numérique ; la mesure sélectionnée est Y. Les points montrent l'association, pas un modèle ajusté ou une relation causale déduite.
