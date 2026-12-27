# Treemap

Afficher un budget d'entreprise, service > équipe > poste de dépense, sous forme de rectangles imbriqués.

## Essayer

Choisissez un parent dans le sélecteur. La grille affiche les enfants de ce parent. Modifiez un **Montant** d'un poste de dépense : son rectangle et le rectangle de tous les parents au-dessus changent.

Videz un montant : ce poste de dépense est omis. Une équipe dont tous les postes sont vides est omise aussi.

Choisissez **Engineering** et entrez un montant sur une ligne d'équipe. La zone de graphique affiche une erreur qui nomme l'équipe : la valeur d'un parent est la somme de ses enfants, donc un parent ne peut pas porter la mesure. Videz la cellule et le graphique revient.

Cliquez sur un rectangle pour approfondir. Le fil d'Ariane en bas vous ramène vers le haut.

## Lisez les déclarations

- `rowMode='attributes'` est obligatoire. Chaque nœud porte `name` et `amount` comme attributs. `rowMode='values'` affiche une erreur.
- Un nœud dont la valeur est un Bag est un parent et ses nœuds imbriqués sont ses enfants, à n'importe quelle profondeur. Tout autre nœud est une feuille.
- `measure='amount'` nomme la seule mesure. Seules les feuilles la portent. Une feuille négative affiche une erreur.
- Les nœuds de niveau supérieur prennent chacun une couleur et leurs descendants l'héritent.
- Le graphique lit l'ensemble du Bag imbriqué. Un changement à n'importe quelle profondeur le redessine.
- Seul le moteur ECharts dessine une treemap.

## Ce que cela enseigne

Une hiérarchie est un Bag imbriqué. Le graphique additionne les branches. La grille modifie une branche à la fois, donc chaque branche a sa propre grille et le sélecteur en affiche une.
