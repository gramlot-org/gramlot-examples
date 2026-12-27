# Fournisseur principal

Choisissez un fournisseur à l'aide de la première colonne. **ID sélectionné** affiche la valeur stockée dans `product.primary_supplier_id`, dont la valeur initiale est `SUP02`. En cliquant à nouveau sur ce bouton radio, il reste sélectionné. Recherchez un autre fournisseur : l'ID choisi reste inchangé même lorsque sa ligne disparaît. Effacez la recherche pour voir son bouton radio sélectionné à nouveau.

## La déclaration

- `check="single"` utilise un bouton radio au lieu d'une case à cocher à choix multiples.
- `checked="^product.primary_supplier_id"` lie un ID scalaire unique dans l'enregistrement du produit.
- `checkedField="supplier_id"` lit l'identité de chaque ligne de fournisseur.
- `primary` nomme la colonne de présentation ; elle n'ajoute pas de champs booléens aux fournisseurs.

Une mise à jour externe des données change le bouton radio sélectionné. Une valeur vide signifie aucun choix. Les ID texte et numérique conservent leur type : `12` et `"12"` sont différents. Les données d'exemple sont partagées par Python et JavaScript ; aucun point de terminaison n'est nécessaire.

L'interaction fonctionne également sur les magasins partiels/en fenêtre : les sélections non chargées sont conservées, et les lignes nouvellement chargées comparent leur ID avec la même valeur liée. Un seul ID est nécessaire, donc cette opération ne nécessite pas de charger tous les fournisseurs. L'exemple utilise un petit magasin complet pour la recherche locale. Il modifie uniquement les données ; la persistance du produit utilise le mécanisme ordinaire de formulaire/sauvegarde de l'application.
