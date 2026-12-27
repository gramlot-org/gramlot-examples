# Plusieurs clients

Choisissez un état, puis ouvrez **Clients** et cochez plusieurs entrées. La fenêtre contextuelle reste ouverte et le paragraphe affiche leurs clés séparées par des virgules. Appuyez sur Échap pour fermer la fenêtre contextuelle.

`dbSelect` choisit un état. `checkBoxText` demande **tous** les clients correspondant à
`condition`; en transmettant l'état actuel via `condition_state`. C'est un exemple Asqueel : les conditions SQL sont une capacité d'Asqueel. Le serveur applique les règles d'accès à la base de données.

La liste complète convient aux ensembles de choix délimités, non à la consultation d'une grande table non restreinte. Il n'y a pas de recherche distante ni de pagination dans ce contrôle.

Changer d'état recharge les choix. Les codes sélectionnés existants sont conservés ; ceux absents des nouvelles options apparaissent comme des codes dans le résumé. Effacez explicitement la sélection si l'application nécessite un effacement lors d'un changement d'état.

`value` contient des clés, tandis que son `_dv_displayedValue` L'attribut contient les captions actuellement disponibles. C'est le même contrat de valeur que le groupe de cases à cocher local. Pour un endpoint d'application au lieu du service de base de données configuré, utilisez
`method`: retournez `{rows, identifier, caption}` pour la liste complète autorisée.
