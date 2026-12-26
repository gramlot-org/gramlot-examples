# Dialogue : édition modale

**Essayez ceci:** Ouvrez le dialogue et essayez le compteur d'arrière-plan : il est bloqué jusqu'à ce que vous fermiez le dialogue. Modifiez le titre, fermez et rouvrez : le brouillon est conservé.

1. Ouvrez le dialogue et modifiez **Titre**. La page et la fenêtre se lient au même `workspace.title`.
2. Essayez **Titre en majuscules** dans la barre d'outils supérieure. Il écrit Data ; les liaisons mettent à jour les deux vues.
3. Déplacez, redimensionnez, réduisez ou agrandissez la fenêtre, puis restaurez-la. Le dialogue reste modal même lorsqu'il est réduit. Le compteur d'arrière-plan ne peut pas être utilisé jusqu'à ce que vous le fermiez.
4. Fermez avec **Terminé** ou × et rouvrez. La fermeture modifie `workspace.open`; elle conserve Source et le brouillon.

Les données d'exemple proviennent de `04-dialog_data.tytx`. Le Bag compagnon initialise également le compteur de démonstration à zéro. L'affichage du compteur utilise `"^.clicks"` avec `mask="Background clicks: {}"`; les expressions de pointeur appartiennent aux attributs, non au texte des nœuds. Cliquer sur le bouton écrit uniquement Data local. Il n'y a pas d'opération d'enregistrement ni de persistance serveur dans cet exemple pédagogique.

La fenêtre expose `window.frame.top`, `.center` et `.bottom`: une barre d'outils en haut, un formulaire au centre et une commande Terminé alignée à droite en bas. Tous restent les mêmes composants tout au long des opérations de fenêtre.

Le déplacement, le redimensionnement, la réduction et l'agrandissement sont explicitement activés ici ; les paramètres par défaut du dialogue restent désactivés.


**Trois régions de barre d'outils:** la fenêtre en possède une `framePane`. Sa région de gauche contient une barre d'outils verticale avec des icônes, sa région supérieure contient la barre d'outils principale et sa région inférieure contient les actions de fermeture ou Enregistrer/Annuler. Le centre conserve les champs modifiables. Essayez une commande de gauche et observez la même Data mise à jour au centre ; le changement de direction de la barre d'outils change la présentation, pas la propriété de la commande.
