# États et banlieues

> **Ce que vous apprenez** — Cliquez sur un État australien pour inspecter ses banlieues sans perdre l'année, la mesure ou la recherche.

Cliquez sur un État sur la carte pour charger ses limites de banlieue ABS et les lignes de ventes. Utilisez Australie pour revenir. Modifiez l'année ou la mesure et recherchez dans la grille : ces choix restent en place lors de l'exploration.

`selectedTerritory` pilote le RPC existant. Le fournisseur joint les localités clients aux limites ABS SAL 2021. Les endroits non appariés restent visibles dans le tableau et les totaux ; ils ne sont pas assignés à une autre banlieue. Les zones grises n'ont pas de ventes appariées. Les compteurs affichent les limites, les zones de ventes appariées et les localités non appariées.

La géométrie renvoyée met à jour le Bag de configuration. La grille et le graphique continuent d'observer les lignes de résultat. Les paramètres du graphique incluent des cartes 2D et des barres 3D ECharts sur une carte avec ligne de base configurable. Les limites sont des approximations statistiques, pas des limites légales.
