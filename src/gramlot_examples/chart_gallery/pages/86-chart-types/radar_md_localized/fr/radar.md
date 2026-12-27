# Radar

Comparer des produits selon cinq critères.

## Essayer

Modifiez un score dans la grille. Le polygone de ce produit se déplace sur l'axe de ce critère.

Chaque axe se termine au score le plus élevé de sa colonne. **Vitesse** est différente : son maximum est fixé à 10 dans les options de la série, donc réduire tous les scores de vitesse ne la redimensionne pas.

Vider une cellule : le produit perd son polygone. Un polygone a besoin d'une valeur sur chaque axe, et un sommet vide siégerait au centre comme un zéro.

## Lire les déclarations

- Chaque ligne est un polygone. `captionField='product'` la nomme dans la légende et l'infobulle.
- Chaque mesure est un axe. `measures` énumère les critères ; la légende dans `seriesOptions` est le nom de l'axe.
- `seriesOptions` peut porter `min` et `max` pour une mesure. Sans eux, l'axe suit les données.
- La grille et le graphique lisent le même `.rows` Bag, donc une modification affecte les deux.
- Seul le moteur ECharts dessine un radar.

## Ce que cela enseigne

Les colonnes de mesure décident la forme du graphique. Ajouter une colonne numérique à `measures` ajoute un axe.
