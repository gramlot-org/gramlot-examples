# Grille

Une commande a une ligne par article. Une grille peut afficher le produit, la quantité et le prix unitaire dans des colonnes distinctes. Dans Gramlot, les lignes vivent dans un Data Bag. Les colonnes décrivent quels champs afficher et comment les afficher.

## Choisir une grille

Utilisez **grid** quand un tableau s'adapte à une mise en page que vous avez déjà. Utilisez **frameGrid** quand les gens ont besoin de travailler avec les lignes. Il place la même grille dans un cadre où vous pouvez ajouter un champ de recherche, des commandes de ligne ou un bouton d'export.

## Un ensemble de lignes, deux vues

Dans **Deux grilles, vues indépendantes**, une grille affiche les meubles et l'autre affiche les articles avec au moins deux unités. Remplacez la quantité de la chaise en lin à zéro. La chaise reste dans la grille des meubles et disparaît de la grille filtrée par quantité. Les deux lisent le même enregistrement. Chaque grille décide quelles lignes afficher et dans quel ordre.
