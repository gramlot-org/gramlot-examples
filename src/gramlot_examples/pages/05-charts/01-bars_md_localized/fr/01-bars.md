# Barres et données en direct

Modifiez le chiffre d'affaires de North, ouvrez Chart et observez les mêmes données dans la grille et le graphique.

## Essayer

Ouvrir **Chart** dans la barre d'outils de la grille. Ouvrir **Paramètres du graphique** pour choisir des moteurs, types et mesures compatibles. Recherchez dans la grille tandis que le graphique flottant reste ouvert : le graphique suit les lignes filtrées. Effacez la recherche pour les restaurer. Fermez et rouvrez le graphique : votre configuration est conservée.

## Lisez les déclarations

- `datapath="report"` donne à ce cadre sa propre portée d'état. Sa configuration de graphique est `report._chart`.
- `storepath=".rows"` lit les lignes dans cette portée. `rowMode="values"` indique que chaque ligne est un Bag de valeurs de champ.
- `searchOn=True` et `chart='bar'` créent les contrôles de barre d'outils partagée. L'exemple ne construit pas de champ de recherche ou de bouton de graphique.
- `chart_engine` et `chart_captionField` initialisent le moteur et la catégorie. Les modifications ultérieures sont conservées dans `._chart`, pas dans un objet d'application distinct.
- `frame.grid.struct()` et ses colonnes décrivent comment les mêmes données apparaissent dans la grille. Les déclarations `dtype` numériques fournissent l'affichage typé en grille et la recherche.
- Le TYTX adjacent contient le petit ensemble de données et la sélection de mesure initiale. Aucune base de données ni RPC personnalisé n'est nécessaire.

## Observez la réactivité

Modifiez **le chiffre d'affaires de North** avant ou après l'ouverture de Chart. L'entrée écrit directement dans `report.rows.north.revenue`; le graphique se met à jour sans appel de redraw. Utilisez Inspector pour modifier la même valeur de Data ou `report._chart.chartType`: les deux chemins utilisent les mêmes abonnements.

## Ce que cela enseigne

Les barres comparent les valeurs de catégorie préparées. Modifiez les mesures sélectionnées ou choisissez des barres horizontales/empilées dans les paramètres partagés. Vega prend en charge les barres de base ; les choix non pris en charge ne sont pas proposés.
