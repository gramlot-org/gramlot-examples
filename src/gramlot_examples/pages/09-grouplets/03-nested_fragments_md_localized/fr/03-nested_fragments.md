# Grouplets imbriqués

Modifiez le contact du site, l'adresse et les notes d'accès, puis rechargez la section composée sans perdre le brouillon.

## Pourquoi utiliser un grouplet ici ?

La @source externe site_profile compose contact_fields et address_fields sur des chemins relatifs. Un rechargement reconstruit ces fragments tout en préservant leurs Data modifiables.

Il s'agit d'un scénario commercial modifiable, avec des champs complets et un aperçu en direct. Les mêmes mécanismes typés Source/Data gèrent toutes les entrées et mises à jour. Chaque `@source` méthode Python requise est visible dans Code ; la page JavaScript est équivalente.

## Essayez

Modifiez le contact du site, l'adresse et les notes d'accès, puis rechargez la section composée sans perdre le brouillon. Modifiez plusieurs champs et comparez l'aperçu. Les champs de texte se mettent à jour au fur et à mesure de la saisie. Ouvrez l'Inspector pour voir les chemins Data distincts. Le rechargement de la page du navigateur réinitialise l'exemple ; il n'y a pas de sauvegarde de base de données dans cette leçon.

## Référence héritée

GenroPy `test_grouplets/01_grouplet_basics.py` démontre des éditeurs d'adresse et de contact complets, des chemins de valeurs explicites et des grouplets simultanés. Le cas imbriqué utilise également la leçon de composition/portée relative de `08_grouplet_edge_cases.py` et
`resources/grouplets/examples/recursive_grouplet.py`. Ces exemples utilisent des méthodes `@source` explicites de Gramlot. Cela ne signifie pas que l’ancien chargeur de ressources ou les onglets récursifs à chargement différé ont été portés.

## Limite

Les grouplets composent des sections modifiables. Ils ne fournissent pas eux-mêmes de sauvegarde/annulation de formulaire, de persistance de base de données, d'assistant ou de grille. Les panneaux ici sont une mise en page et un CSS ordinaires, pas des implémentations de GroupletCard ou GroupletForm.
