# Choix unique : un code ou des indicateurs individuels

Une commande nécessite une méthode de livraison. Choisissez **Express**. Sa légende est lisible par le client, tandis que le champ stocke le code `express`. Utilisez ce groupe quand le reste de votre application a besoin d'une valeur pour un enregistrement, un filtre ou une commande.

Choisissez maintenant **Pochette** dans le groupe d'emballage. Comparez les deux indicateurs : la pochette devient vraie et la boîte devient fausse. Le code de livraison reste inchangé. Les boutons radio individuels conviennent à un modèle qui dispose déjà de champs booléens séparés et qui exige l'exclusion mutuelle au sein d'un groupe.

Pour un nouvel enregistrement avec une seule colonne de livraison, utilisez le groupe valorisé par le code directement. Construire des indicateurs et écrire un contrôleur pour les traduire en un code ferait un travail en double avec celui du widget.
