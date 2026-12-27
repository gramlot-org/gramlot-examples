# Terrain de jeu des régions imbriquées

**Essayez ceci:** Déplacez un contrôle de taille, puis faites glisser son séparateur correspondant. Les deux mettent à jour la même dimension ; les niveaux imbriqués conservent leurs propres tailles.

Ceci est un petit espace de travail client avec plusieurs dispositions à l'intérieur. C'est volontairement plus chargé que les premiers exemples : la navigation, les détails, un éditeur et une sortie ont tous besoin d'espace. Les curseurs vous permettent de voir quel conteneur possède quelle zone.

Si la page semble compliquée au premier abord, commencez par un seul curseur. Vous n'avez pas besoin de comprendre l'arrangement entier d'un coup.

## Essayez-le

Déplacez un curseur de taille de région un peu, puis revenir en arrière. Suivez la limite qui se déplace. Appartient-elle à l'espace de travail extérieur, ou à une disposition à l'intérieur ? Répétez avec un curseur pour un niveau différent.

Ensuite, faites glisser le même séparateur. Son curseur se déplace immédiatement : les deux contrôles mettent à jour le même nombre. Ouvrez l'Inspector sur Data pour suivre `regions.outer.left` lors du déplacement du curseur de largeur de navigation ou de son séparateur. Essayez aussi une région imbriquée.

Entrez maintenant un nom de client et une note. Changez aussi une date ou une option de livraison. Recherchez les endroits où ces valeurs sont répétées. Ce sont des vues de Data partagées, pas des copies séparées du client.

Déplacez à nouveau les curseurs. Les régions deviennent plus larges, plus étroites, plus hautes ou plus courtes tandis que vos modifications restent. Fermez un tiroir, réorganisez une autre zone, et rouvrez-le. Masquer un panneau n'a pas supprimé son contenu.

Enfin, essayez les contrôles de conception et de rayon d'angle. Ceux-ci changent la présentation tandis que le même espace de travail client reste actif.

## Comment un nombre devient une taille

Le curseur et la région utilisent tous deux un pointeur simple vers le même nombre. Les largeurs et hauteurs de région numériques sont en pixels ; le borderContainer les convertit en CSS en interne. Faire glisser le séparateur réécrit le nombre contraint via la liaison, donc le curseur le suit immédiatement.

```python
sliders.horizontalSlider(value="^regions.outer.left", min=90, max=240, step=1, live=True)
nav = outer.borderContainer(region="left", width="^regions.outer.left",
                            splitter=True, minSize=90, maxSize=240)
```

Chaque curseur de taille utilise `step=1`. Il corrige également les nombres reçus via la liaison : une mesure de séparateur fractionnaire telle que `176.73` devient `177` dans Data, puis le panneau et l'étiquette suivent cette même valeur. Dans Inspector, définissez `regions.outer.left`
à `176.73` et observez-le s'établir à `177`. Le curseur n'écrit que lorsqu'une correction est nécessaire ; un nombre déjà sur la grille d'étapes n'est pas réécrit.

Il n'y a pas de suffixe de formatage ou de contrôleur de synchronisation. `regions` est simplement la branche Data choisie par cet exemple ; ce n'est pas un paramètre de conteneur spécial. Vous pouvez trouver les sept liaisons de taille partagées dans **Code**.

Les conteneurs imbriqués ont toujours une responsabilité simple : chacun dispose ses propres enfants immédiats. Le conteneur externe ne calcule pas les positions de chaque champ dans l'éditeur.

## Ce qu'il faut emporter dans votre propre page

Construisez d'abord la disposition externe, puis donnez à une région son propre conteneur uniquement quand elle a besoin de zones indépendantes. Connectez les tailles à Data si les utilisateurs ou la logique applicative doivent les contrôler. Les séparateurs ordinaires suffisent quand vous voulez seulement que les gens redimensionnent en glissant.

**Données d'exemple:** `05-nested_lab_data.tytx` fournit le Bag initial en Python et JavaScript. Les valeurs par défaut de l'interface initialisent l'état de l'interface utilisateur ; les liaisons gèrent les modifications ultérieures.
