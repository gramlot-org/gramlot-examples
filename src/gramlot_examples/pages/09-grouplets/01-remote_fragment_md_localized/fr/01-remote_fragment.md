# Détails du client

Changez le type de client, modifiez les coordonnées et revenez au type précédent : son brouillon reste disponible.

## Pourquoi utiliser un grouplet ici ?

Un paramètre distant sélectionne les champs client. Les données de contact communes restent partagées avec un aperçu en direct ; basculer le fragment ne supprime pas le brouillon.

Il s'agit d'un scénario commercial modifiable, avec des champs complets et un aperçu en direct. Les mêmes mécanismes Source/Data typés gèrent toutes les entrées et mises à jour. Chaque méthode Python obligatoire `@source` est visible dans le code ; la page JavaScript est équivalente.

## Essayez

Changez le type de client, modifiez les coordonnées et revenez au type précédent : son brouillon reste disponible. Modifiez plusieurs champs et comparez l'aperçu. Les champs de texte se mettent à jour au fur et à mesure de votre saisie. Ouvrez l'inspecteur pour voir les chemins Data distincts. Le rechargement de la page du navigateur réinitialise l'exemple ; il n'y a pas de sauvegarde de base de données dans cette leçon.

## Référence héritée

GenroPy `test_grouplets/01_grouplet_basics.py` présente des éditeurs d'adresses et de contacts complets, des chemins de valeurs explicites et des grouplets simultanés. Le cas imbriqué utilise également la leçon de composition/portée relative de `08_grouplet_edge_cases.py` et
`resources/grouplets/examples/recursive_grouplet.py`. Ces exemples utilisent des méthodes Gramlot explicites ; ils ne réclament pas le chargeur de ressources hérité ou les onglets récursifs paresseux qui ont été portés. `@source` méthodes ; ils ne réclament pas le chargeur de ressources hérité ou les onglets récursifs paresseux qui ont été portés.

## Limite

Les grouplets composent des sections éditables. Ils ne fournissent pas eux-mêmes l'enregistrement/l'annulation de formulaire, la persistance de base de données, un assistant ou une grille. Les panneaux ici sont une mise en page et un CSS ordinaires, pas des implémentations de GroupletCard ou GroupletForm.
