# Modifier un compteur avec multiValueEditor

Remplacer **Title** par *Miles walked*, définir **Count** à *5* et renommer le bouton *Add a mile*.
L'appuyer une fois. L'aperçu et l'éditeur affichent tous les deux *6*. Activer **Disabled** pour empêcher un autre incrément.

## Ajouter une propriété

1. Dans **Button attributes**, supprimer **Disabled** avec **×**. Vous pouvez appuyer à nouveau sur le bouton.
2. Ouvrir **Property name**, choisir `disabled` parmi les suggestions et appuyer sur **+**. La case à cocher réapparaît car la description du champ déclare toujours un booléen.
3. Dans **Counter values**, saisir `goal` comme nouveau nom de propriété, choisir **Number** et appuyer sur **+**. Entrée *20* dans la nouvelle ligne. Ouvrir l'Inspector pour trouver `counter.score.goal` dans Data. L'aperçu affiche uniquement les champs qu'il lit, donc ajouter un objectif laisse le comptage inchangé.

## Suivre une modification

Les deux éditeurs utilisent des parties différentes du même Data Bag.

| Éditeur | Où les champs résident | Liaison dans l'aperçu |
| --- | --- | --- |
| Button attributes | Attributs du nœud `.props` node | `^.props?variant` |
| Counter values | Enfants du `.score` Bag | `^.score.count` |

Avec `rowMode="attributes"`le bouton lit la légende, la variante et l'état désactivé à partir d'un nœud. Avec `rowMode="values"`le compteur lit une valeur de texte, un entier et une couleur à partir de trois nœuds enfants. Le bouton écrit au même `.score.count` que le deuxième éditeur affiche.

Chaque `fields` Bag décrit comment éditer les données. Ses étiquettes de nœud correspondent aux noms des propriétés. L' `label` attribut fournit la légende visible, `dtype` identifie le type de valeur et
`widget` sélectionne un contrôle spécifique. La variante utilise un `filteringSelect` avec quatre choix. L'accent utilise un `colorpicker`. Modifiez-le pour recolorer la bande à côté du compteur.
