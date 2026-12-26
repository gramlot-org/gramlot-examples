# Graphiques

> **Ce que vous apprenez** — Connectez un magasin Data à des grilles et des graphiques, modifiez la configuration via des liaisons de données, comparez les moteurs et animez les signaux et les instantanés.

Un graphique a **deux entrées dans le magasin Data**: les lignes à afficher et la configuration décrivant comment les afficher. Ce sont toutes les deux des Bags. La modification de l'une ou l'autre entrée met à jour le graphique via les liaisons réactives de Gramlot : modifiez une valeur, changez une mesure ou un axe, filtrez la grille ou remplacez les lignes reçues d'un serveur. Les actions de l'application n'ont pas besoin d'appeler une méthode de redraw.

`frameGrid` utilise `storepath` pour les lignes et son propre `datapath` pour l'état de l'interface. `chart=True` ajoute l'icône de graphique à sa barre d'outils existante. `chart="bar"` choisit aussi le type initial. `chart_*` fournit la configuration initiale ; la configuration active se trouve à `._chart` sous le chemin de données du cadre. La configuration existante est conservée lorsque la fenêtre se ferme et se rouvre. Chaque frameGrid a besoin d'un chemin de données distinct, même lorsque plusieurs cadres partagent le même magasin de lignes.

`searchOn=True` ajoute la recherche à la même barre d'outils. Le graphique suit la vue filtrée de cette grille. La recherche ne supprime pas les lignes du Bag d'origine. Ouvrez Inspector pour comparer les lignes, `._chart` et Source en essayant les exemples.

## Choisir un itinéraire

- **Barres et tendances:** un magasin Data derrière une grille et un graphique, incluant les ventes australiennes.
- **Heure:** avancez parmi les instantanés de ventes mensuels préparés.

## Galerie de graphiques

Les graphiques en secteurs et anneau, points de dispersion, barres et surfaces 3D, cartes et les types de graphiques (jauges, entonnoir, radar, coordonnées parallèles, carte thermique, sankey, chandelier, boxplot, treemap et sunburst) se trouvent dans la
[galerie de graphiques](/chart_gallery/). La galerie de graphiques renvoie à cette galerie.

## Moteurs

| Moteur | Utilisation implémentée dans Gramlot | Essayez-le ici |
| --- | --- | --- |
| ECharts | Graphiques 2D, vues Cartésiennes 3D et géographiques ; 3D charge ECharts GL | Barres et tendances ; actions, barres 3D et cartes dans la galerie de graphiques |
| Plotly | Graphiques 2D natifs, dispersion/ligne/surface 3D et cartes 2D | Comparaisons de moteurs ; 3D numérique dans la galerie de graphiques |
| Vega | Barres, lignes et graphiques en secteurs | Changer de moteur dans un graphique simple |
| uPlot | Lignes avec un champ X numérique ou date | Tendances avec des positions d'échantillon numériques |

Il s'agit de capacités d'adaptateur implémentées, non de toutes les fonctionnalités proposées par les bibliothèques externes. Les moteurs se chargent lors de l'utilisation. Les paramètres partagés affichent les choix compatibles ; la configuration externe non supportée est signalée plutôt que convertie silencieusement. La 3D nécessite le support WebGL du navigateur.

## Lire le code

Python et JavaScript déclarent la même interface. Les exemples de lignes initiales et la configuration optionnelle se trouvent dans le fichier adjacent `_data.tytx` afin que les données générées ne masquent pas la leçon. Ouvrez **Explication** pour le rôle de chaque déclaration. Les mesures sont préparées en amont : le moteur de rendu ne calcule pas les totaux commerciaux ni ne groupe les enregistrements pour vous. Tous ces exemples fonctionnent sans base de données.


## Continuez avec les rapports en direct originaux

La galerie de serveur configurée expose également **Graphiques · Rapports en direct**: Ventes en Australie, instantanés quotidiens/mensuels, exploration état-vers-banlieue, le flux sinus continu et les deux représentations de lignes Bag. Ceux-ci utilisent les fournisseurs et exemples originaux ; les exigences en matière de base de données et de géographie sont documentées dans cette section.
