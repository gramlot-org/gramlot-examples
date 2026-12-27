# Deux grilles, vues indépendantes

Les grilles affichent les **mêmes nœuds Bag** à travers deux vues de collection indépendantes. La première commence avec Furniture uniquement, triée par Category croissant et Quantity décroissant. La seconde commence avec Quantity >= 2, triée par Quantity décroissant et Unit price croissant.

## Essayez

- Recherchez, triez ou glissez-déposez les lignes dans une grille. L'autre conserve son propre filtre et son ordre.
- Cliquez **Basculer la quantité de Linen chair**. Les deux vues voient le même enregistrement mis à jour :
  à zéro, il reste dans Furniture et quitte la vue filtrée par quantité. Basculez
  à nouveau pour le ramener. Aucun enregistrement n'a été copié ou supprimé par le filtrage.
- Redimensionner une ligne : sa hauteur appartient également à cette grille.
- Effacer une recherche : seule cette vue révèle toutes les lignes, en conservant son ordre actuel.

## Ordre croissant et décroissant mixte

1. Cliquez **Category**: croissant, priorité 1.
2. Maj+clic **Quantity**: croissant, priorité 2.
3. Maj+clic **Quantity** à nouveau : décroissant, toujours priorité 2.

Le résultat est **Category ↑ 1, Quantity ↓ 2**. Un simple clic choisit une seule colonne de tri ; Maj+clic préserve les autres. Chaque en-tête actif affiche sa flèche et son numéro de priorité. Entrée/Espace sur un en-tête actif a le même comportement, y compris Maj. Glisser-déposer une ligne passe uniquement cette vue à l'ordre manuel.

## Lire le code

Les deux déclarations frameGrid utilisent `.rows`. Chaque Source de grille possède une
`BagCollectionView`; le parent `BagCollectionStore` fournit les nœuds d'origine et leurs notifications de modification. Les indices de tri et les filtres ne sont pas stockés sur les nœuds métier partagés. La structure de grille reste des Data ordinaires.

`sortedBy` et `filter` sont des demandes déclaratives. L'exemple fournit des valeurs initiales différentes ; les liaisons réactives peuvent émettre des demandes ultérieures en modifiant ces valeurs. Les critères interactifs actuels appartiennent à la vue et n'écrivent pas sur ces paramètres. L'analyse numérique/date du filtre hérite de la locale du navigateur.

Les cellules restent en lecture seule. Le bouton utilise une méthode Logic normale pour modifier le Bag partagé. Recharger restaure les lignes d'exemple et les deux vues initiales ; il n'y a pas de sauvegarde de base de données ou de filtrage distant dans cet exemple.
