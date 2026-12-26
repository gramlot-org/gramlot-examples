# 6. Espace de travail document complet

La même méthode Python déclare une fenêtre contextuelle et une barre d'outils permanente. Une collection JS préparée enregistre les valeurs par défaut des commandes ; le contenu du cadre central traite leurs messages à cinq champs en utilisant les méthodes Logic nommées et les écritures Data.

Essayez Enregistrer dans les deux présentations, Détails, liaisons désactivées/masquées, le résolveur Export, espaceurs fixes/élastiques, une entrée intégrée et une barre permanente imbriquée. Les deux actions Enregistrer supplémentaires démontrent la capture de confirmation et de paramètres avant un délai. L'erreur du résolveur échoue intentionnellement sur le point de terminaison ; désactivez-la pour récupérer.

Ceci est un essai d'intégration Python provisoire, pas une API de menu stable ou une version. Il utilise le mécanisme de catalogue supplémentaire existant ; les leçons communes entre les hôtes restent inchangées.

## Lire la composition

`document_menu` est la liste de commandes réutilisable. La même liste apparaît dans les présentations de l'espace de travail. `export_menu` fournit le contenu différé. Suivez le destinataire central pour voir où les commandes mettent à jour Data ; la mise en page du menu ne contient pas d'état métier.

## Étiquettes de champ

`lbl` déclare l'étiquette visible et l'associe à l'entrée via la boîte à étiquettes partagée. Aucune étiquette HTML séparée ni nom ARIA répété n'est nécessaire.
