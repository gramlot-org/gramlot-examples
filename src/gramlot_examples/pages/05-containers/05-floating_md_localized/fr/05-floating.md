# Flottant : garder la page utilisable

**Essayez ceci:** Ouvrez la fenêtre flottante, puis utilisez le compteur en arrière-plan. Les deux restent utilisables. Modifiez le titre et regardez la page se mettre à jour ; fermez et rouvrez pour conserver le même brouillon.

1. Ouvrir la fenêtre flottante et modifier **Titre**. La page et la fenêtre se lient aux mêmes `workspace.title`.
2. Essayer **Titre en majuscules** dans la barre d'outils supérieure. Elle écrit dans Data ; les liaisons mettent à jour les deux vues.
3. Déplacez, redimensionnez, réduisez ou agrandissez la fenêtre, puis restaurez-la. Le flottant est non-modal : le compteur en arrière-plan reste utilisable, même pendant que vous modifiez ou réduisez la fenêtre.
4. Fermez avec **Terminé** ou × et rouvrez. La fermeture modifie `workspace.open`; elle conserve la Source et le brouillon.

Les données d'exemple proviennent de `05-floating_data.tytx`. Le Bag compagnon initialise également le compteur de démonstration à zéro. L'affichage du compteur utilise `"^.clicks"` avec `mask="Background clicks: {}"`; les expressions de pointeur appartiennent aux attributs, non au texte du nœud. Cliquer sur le bouton écrit uniquement dans Data local. Il n'y a pas d'opération de sauvegarde ni de persistance serveur dans cet exemple pédagogique.

La fenêtre expose `window.frame.top`, `.center` et `.bottom`: une barre d'outils en haut, un formulaire au centre et une commande Terminé alignée à droite en bas. Tous restent les mêmes composants tout au long des opérations de fenêtre.

Le déplacement, le redimensionnement et la réduction sont activés par défaut pour floatingPane ; l'agrandissement est explicitement activé ici.


**Trois régions de barre d'outils:** la fenêtre en possède une `framePane`. Sa région gauche contient une barre d'outils d'icônes verticale, sa région supérieure contient la barre d'outils principale et sa région inférieure contient les actions de fermeture ou Enregistrer/Annuler. Le centre conserve les champs modifiables. Essayez une commande de gauche et regardez les mêmes Data se mettre à jour au centre ; le changement de direction de la barre d'outils modifie la présentation, non la propriété de la commande.
