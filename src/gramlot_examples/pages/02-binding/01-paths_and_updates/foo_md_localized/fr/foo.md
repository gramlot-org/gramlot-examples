# Charger et rejouer les données

Modifiez le nom du client. L'aperçu se met à jour pendant que vous tapez. Choisissez un accent différent pour changer la couleur de l'aperçu.

Le brouillon commence vide. Utilisez **Play · remplir l'exemple**. Le nom apparaît immédiatement et la ville suit après une courte pause. Modifiez maintenant le nom du brouillon et comparez-le avec le client. Le brouillon est une copie séparée de l'enregistrement saisi, y compris ses attributs de nœud.

Appuyez sur Play immédiatement suivi de **Effacer le brouillon**. La mise à jour de la ville en attente est annulée. Appuyer à nouveau sur Play prend un nouvel instantané du client actuel.

Le client initial provient du fichier Data adjacent partagé par les trois versions linguistiques. Le rechargement de la page restaure ce client.

Les champs et commandes du brouillon utilisent des chemins relatifs. Les commandes lisent l'enregistrement client partagé et publient l'exemple en attente à l'état de l'interface utilisateur de la page afin que Effacer puisse annuler une mise à jour retardée.
