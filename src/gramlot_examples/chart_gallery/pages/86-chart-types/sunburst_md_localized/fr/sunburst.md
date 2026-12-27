# Diagramme en anneaux

Afficher un budget d'entreprise, département > équipe > poste de dépense, sous forme d'anneaux concentriques.

## Essayer

Choisissez un parent dans le sélecteur. La grille affiche les enfants de ce parent. Modifiez un **Montant** d'un poste de dépense : son arc et les arcs de tous les parents au-dessus changent.

Vider un montant : ce poste de dépense est omis. Une équipe dont tous les postes sont vides est omise aussi.

Choisissez **Engineering** et saisissez un montant sur une ligne d'équipe. La zone de graphique affiche une erreur qui nomme l'équipe : la valeur d'un parent est la somme de ses enfants, donc un parent ne peut pas porter la mesure. Videz la cellule et le graphique s'affiche.

Cliquez sur un arc pour zoomer dedans. Cliquez sur le centre pour revenir.

## Lire les déclarations

- `rowMode='attributes'` est requis. Chaque nœud porte `name` et `amount` en tant qu'attributs. `rowMode='values'` affiche une erreur.
- Un nœud dont la valeur est un Bag est un parent et ses nœuds imbriqués sont ses enfants, à n'importe quelle profondeur. Tout autre nœud est une feuille.
- `measure='amount'` nomme la seule mesure. Seules les feuilles la portent. Une feuille négative affiche une erreur.
- Les nœuds de niveau supérieur prennent chacun une couleur et leurs descendants l'héritent. Le niveau supérieur est le premier anneau, le centre contient la racine.
- Le graphique lit tout le Bag imbriqué. Un changement à n'importe quelle profondeur le redessine.
- Seul le moteur ECharts dessine un diagramme en anneaux.

## Ce que cela enseigne

Le même Bag imbriqué dessine une treemap ou un diagramme en anneaux : seul l'élément change, `chartTreemap` ou `chartSunburst`La hiérarchie appartient aux données, pas au graphique.
