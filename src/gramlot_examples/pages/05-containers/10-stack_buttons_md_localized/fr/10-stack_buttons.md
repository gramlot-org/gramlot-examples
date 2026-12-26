# Une Stack, trois contrôles

Tapez une note. Choisissez **Review** dans la barre à l'intérieur **Notes**. Cette barre disparaît avec sa page. Les barres supérieure et inférieure affichent toujours **Review** comme sélectionné. Choisissez **Home** pour revenir à la même note.

Ouvrez **Draft** depuis la barre inférieure. Cliquez sur sa croix, annulez une fois, puis confirmez. Les trois barres perdent le bouton Draft. Home et le nom de la page actuelle restent en place car ils sont dans des emplacements distincts.

## Quel widget devrais-je utiliser ?

| Ce que vous voulez | Ce qu'il faut utiliser |
| --- | --- |
| Une rangée d'onglets attachée aux panneaux | `tabContainer` |
| Un curseur ou Data choisit la page visible | `stackContainer`comme dans la leçon du curseur |
| Boutons de page entre les actions de la barre d'outils fixe | `stackButtons` dans la barre d'outils du cadre |
| Navigation à l'intérieur d'une page | `parentStackButtons` trouve la Stack englobante la plus proche |
| Un deuxième contrôle en dehors du cadre | Passez le nœud Source Stack au contrôle autonome `stackButtons` |

## Suivre la sélection

Le menu supérieur dit `home,|,stackButtons,*,current`Le cadre fournit la Stack centrale. La Page fournit le bouton Home et l'étiquette de la page actuelle. Le séparateur et l'espace flexible appartiennent au menu.

Seule la Stack se lie `selectedPage` à `^.page`Les boutons suivent les panneaux titrés dans l'ordre. **Home** écrit le nom de la page `notes` au même chemin Data. Fermer Draft supprime son panneau. Rechargez pour restaurer l'exemple initial.
