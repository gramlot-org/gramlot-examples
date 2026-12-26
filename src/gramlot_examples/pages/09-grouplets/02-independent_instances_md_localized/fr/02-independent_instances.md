# Éditeurs d'adresses indépendants

Modifiez l'adresse de livraison d'une commande tandis que son adresse de facturation reste inchangée.

## Pourquoi utiliser un grouplet ici ?

Une @source address_fields method crée deux éditeurs complets sous les chemins order.billing et order.shipping distincts. Les aperçus de routage suivent les données sans appels RPC supplémentaires.

Il s'agit d'un scénario commercial modifiable, avec des champs complets et un aperçu en direct. Les mêmes mécanismes Source/Data typés gèrent toutes les entrées et mises à jour. Chaque `@source` method requis est visible dans Code ; la page JavaScript est équivalente.

## Essayer

Modifiez l'adresse de livraison d'une commande tandis que son adresse de facturation reste inchangée. Modifiez plusieurs champs et comparez l'aperçu. Les champs de texte se mettent à jour au fur et à mesure de la saisie. Ouvrez l'Inspector pour voir les chemins de données distincts. Le rechargement de la page du navigateur réinitialise l'exemple ; il n'y a pas de sauvegarde de base de données dans cette leçon.

## Référence héritée

GenroPy `test_grouplets/01_grouplet_basics.py` démontre des éditeurs d'adresses et de contacts complets, des chemins de valeurs explicites et des grouplets simultanés. Le cas imbriqué utilise également la leçon composition/relative-scope de `08_grouplet_edge_cases.py` et
`resources/grouplets/examples/recursive_grouplet.py`. Ces exemples utilisent des méthodes `@source` explicites de Gramlot. Cela ne signifie pas que l’ancien chargeur de ressources ou les onglets récursifs à chargement différé ont été portés.

## Limite

Les grouplets composent des sections modifiables. Ils ne fournissent pas eux-mêmes l'enregistrement/annulation du formulaire, la persistance de la base de données, un assistant ou une grille. Les panneaux ici sont une mise en page et un CSS ordinaires, et non des implémentations de GroupletCard ou GroupletForm.
