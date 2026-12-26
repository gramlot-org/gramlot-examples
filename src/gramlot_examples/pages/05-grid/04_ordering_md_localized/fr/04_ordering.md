# Tri multicolonne et glisser-déposer de lignes

Triez les valeurs brutes du Bag selon plusieurs critères, puis définissez un ordre de lignes manuel.

## Essayez

Cliquez sur Catégorie, puis Maj+cliquez sur Quantité. Comparez les catégories égales. Glissez une ligne pour passer à l'ordre manuel ; les indicateurs de tri disparaissent.

## Lire le code

Les nombres se trient comme des nombres bruts du Bag, y compris 2 et 12. Le tri calcule un index basé sur les nœuds originaux dans la vue de collection de cette grille ; il ne réordonne jamais ou n'annote pas le Bag métier. Glissez une ligne avant ou après une autre : `selfDragRows=True` demande à la même vue de mettre à jour son index et d'effacer son tri actif. Une autre grille sur le même Bag conserve son propre index et ses critères.

L'élément adjacent `_data.tytx` fournit les lignes d'exemple. Les cellules sont en lecture seule. Utilisez les paramètres de la galerie pour comparer les thèmes et le mode clair/sombre. Le rechargement restaure les données d'exemple ; ces exemples ne sont pas enregistrés sur un serveur.

Pour les directions mixtes : cliquez sur Catégorie (croissant), Maj+cliquez sur Quantité (croissant), puis Maj+cliquez à nouveau sur Quantité (décroissant). Les flèches d'en-tête indiquent la direction et les nombres indiquent la priorité. Ces demandes n'affectent que cette vue de grille.
