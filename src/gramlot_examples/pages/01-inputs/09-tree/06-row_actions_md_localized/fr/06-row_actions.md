# Actions de ligne d'arbre

Sélectionner **Notes**, puis déplacez le pointeur vers **Checklist** sans cliquer sur sa légende. L'arbre déplace sa barre d'action partagée vers Checklist. Appuyez sur son bouton de validation. Le chemin traité devient `checklist`, tandis que le chemin sélectionné reste
`notes`. La barre suit également la ligne active lors de la navigation au clavier.

Accéder à **Archive**. Son `actionMode` masque le bouton d'inspection, tandis que **Plus**
reste disponible. Ouvrez la liste déroulante et choisissez **Enregistrer le chemin de la ligne**. Le rapport affiche maintenant `archive` et affiche toujours `notes` comme sélection.

Avec le clavier, appuyez sur Tab pour entrer dans l'arbre et utilisez Haut ou Bas pour focus une ligne. Appuyez sur Tab pour atteindre ses actions disponibles, puis Entrée pour en activer une.

L'arbre accepte un `rowActions` enfant. Il contient un bouton et une liste déroulante. La méthode nommée `actionState` reçoit `{item, path, action, state}`
pour chaque contrôle ayant un `rowAction` et retourne `{hidden, icon, title}`
de façon synchrone. Le contrôleur d'action et de menu reçoit `item` et
`path` de la barre. Leur seul effet est la mise à jour du rapport de la page.
