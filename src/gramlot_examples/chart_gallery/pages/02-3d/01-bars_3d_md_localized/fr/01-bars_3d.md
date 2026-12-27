# Barres 3D

Comparez le chiffre d'affaires par région et trimestre à l'aide de deux dimensions catégoriques.

## Essayer

Ouvrir **Graphique** dans la barre d'outils de la grille. Ouvrir **Paramètres du graphique** pour choisir les moteurs, types et mesures compatibles. Recherchez dans la grille tandis que le graphique flottant reste ouvert : le graphique suit les lignes filtrées. Effacez la recherche pour les restaurer. Fermez et rouvrez le graphique : votre configuration est conservée.

## Lire les déclarations

- `datapath="report"` donne à ce cadre sa propre portée d'état. Sa configuration de graphique est `report._chart`.
- `storepath=".rows"` lit les lignes dans cette portée. `rowMode="values"` indique que chaque ligne est un Bag de valeurs de champ.
- `searchOn=True` et `chart='bar3D'` créent les contrôles de barre d'outils partagés. L'exemple ne construit pas un champ de recherche ou un bouton de graphique.
- `chart_engine` et `chart_captionField` initialisent le moteur et la catégorie. Les modifications ultérieures sont maintenues dans `._chart`, et non dans un objet d'application distinct.
- `frame.grid.struct()` et ses colonnes décrivent comment les mêmes données apparaissent dans la grille. Les déclarations numériques `dtype` fournissent l'affichage et la recherche typés en grille.
- Le TYTX adjacent contient le petit ensemble de données et la sélection de mesure initiale. Aucune base de données ni RPC personnalisé n'est nécessaire.

## Ce que cela enseigne

Region et Quarter sont deux dimensions catégoriques ; Revenue est la hauteur. `chart_secondCaptionField` fournit la deuxième dimension. Ce type est implémenté avec ECharts GL ; les barres mesh personnalisées Plotly sortent de la portée prise en charge.
