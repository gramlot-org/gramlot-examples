# Lignes et zones

Comparez des échantillons numériques fournis sous forme de lignes ou de zones ; essayez uPlot pour les lignes.

## Essayez

Ouvrez **Graphique** dans la barre d'outils de la grille. Ouvrez **Paramètres du graphique** pour choisir les moteurs, types et mesures compatibles. Recherchez dans la grille tandis que le graphique flottant reste ouvert : le graphique suit les lignes filtrées. Effacez la recherche pour les restaurer. Fermez et rouvrez le graphique : votre configuration est conservée.

## Lisez les déclarations

- `datapath="report"` donne à ce cadre sa propre portée d'état. Sa configuration de graphique est `report._chart`.
- `storepath=".rows"` lit les lignes dans cette portée. `rowMode="values"` dit que chaque ligne est un Bag de valeurs de champs.
- `searchOn=True` et `chart='line'` créent les commandes de barre d'outils partagées. L'exemple ne construit pas de champ de recherche ni de bouton de graphique.
- `chart_engine` et `chart_captionField` initialisent le moteur et la catégorie. Les modifications ultérieures sont conservées dans `._chart`, et non dans un objet d'application séparé.
- `frame.grid.struct()` et ses colonnes décrivent comment les mêmes données apparaissent dans la grille. Les déclarations numériques `dtype` fournissent l'affichage et la recherche typés dans la grille.
- Le TYTX adjacent contient le petit ensemble de données et la sélection de mesure initiale. Aucune base de données ni RPC personnalisé n'est nécessaire.

## Ce que cela enseigne

Utilisez des positions d'échantillon numériques sur X. Comparez les lignes et zones dans ECharts ou Plotly ; uPlot accepte uniquement les lignes. Une ligne relie les échantillons fournis : le graphique n'invente pas de mesures manquantes.
