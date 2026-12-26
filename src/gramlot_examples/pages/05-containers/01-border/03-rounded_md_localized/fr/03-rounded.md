# Bordures arrondies et popups

**Essayez:** Modifiez le rayon des coins, puis ouvrez un calendrier ou une popup de sélection. Comparez les bords du conteneur imbriqué et les contrôles qu'il contient.

Les coins arrondis peuvent donner une apparence plus douce à un espace de travail, mais ils ne doivent jamais gêner un calendrier, une liste de choix ou un message d'erreur utile. Cet exemple vous permet d'essayer ces fonctionnalités ensemble.

La mise en page externe et celle qui se trouve à l'intérieur partagent un paramètre de rayon des coins. Vous verrez les deux réagir à un seul contrôle.

## Essayez

Déplacer **Rayon des coins** lentement de zéro vers 48. À zéro, les coins sont carrés. À mesure que la valeur augmente, observez les limites intérieures ainsi que le contour extérieur. La page modifie une mise en page existante, elle ne charge pas une autre version de celle-ci.

Ouvrez le calendrier des rendez-vous, puis ouvrez la liste Livraison. Essayez cela avec un rayon de coin généreux et avec un éditeur étroit. Une popup doit rester utilisable même si le champ se situe près d'un bord arrondi.

Entrez un nom d'une lettre. Le message d'erreur flotte à côté du champ invalide plutôt que de repousser les champs suivants vers le bas. Vous pouvez continuer à lire le formulaire sans perdre votre place.

Enfin, redimensionnez une région ou fermez un tiroir et rouvrez-le. Vos modifications doivent toujours être là.

## Pourquoi un curseur change les deux mises en page

Les deux conteneurs lisent la même valeur Data pour leur attribut rounded. C'est une liaison : au lieu d'attribuer un rayon une fois, vous indiquez au conteneur où le lire. Quand le curseur change cette valeur, les deux conteneurs se mettent à jour.

L'arrière-plan arrondi et la popup ont des rôles différents. L'arrière-plan reste dans la forme du panneau. Le calendrier et la popup de choix peuvent apparaître au-dessus, donc le bord arrondi ne coupe pas les choix.

## Votre prochaine expérience

Essayez les thèmes Blueprint et Pillow dans les paramètres. La présentation change, mais la mise en page et les valeurs que vous avez saisies restent les mêmes. Ensuite, consultez **Tiroirs** pour explorer comment un panneau peut ne pas vous gêner sans perdre votre travail.

**Données d'exemple:** `03-rounded_data.tytx` fournit le Bag initial en Python et JavaScript. Les valeurs par défaut de l'interface initialisent l'état de l'interface utilisateur ; les liaisons traitent les modifications ultérieures.
