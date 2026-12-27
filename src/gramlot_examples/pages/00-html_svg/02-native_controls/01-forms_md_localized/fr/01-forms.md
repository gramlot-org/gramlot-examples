# Étiquettes et boîtes

> **Ce que vous apprenez**
>
> Donnez une étiquette à n'importe quel élément HTML et stylisez sa boîte externe, en utilisant le même
> mécanisme Labelbox que les composants Gramlot.

`input` et `div` sont des éléments HTML ordinaires. L'ajout de `lbl` demande à Gramlot de présenter l'élément à l'intérieur d'une Labelbox avec cette étiquette. Le `div` conserve son paragraphe comme enfant : une Labelbox peut entourer du contenu, pas seulement une entrée.

`box_width`, `box_padding`, `box_border` et `box_border_radius` stylisent la Labelbox externe. Les deux boîtes ont la même largeur ; `box_max_width="100%"` permet au Résumé de s'adapter à des panneaux plus petits. La bordure utilise la couleur du thème actuel. Ils sont séparés de `color` ou `padding` sur l'élément lui-même. Essayez de modifier la largeur ou le remplissage, ou ajoutez `lbl_position="L"` pour placer une étiquette à gauche.

C'est la même Labelbox utilisée par les composants Gramlot, qui sont présentés au chapitre suivant. `html_button` sélectionne explicitement le bouton HTML natif ; `button`
sélectionne le composant plus riche de Gramlot. Le bouton natif dans cet exemple n'a aucune action.
