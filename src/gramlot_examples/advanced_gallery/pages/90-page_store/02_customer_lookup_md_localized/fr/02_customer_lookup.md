# Publier une demande client

Le navigateur publie load_customer avec un argument pkey nommé. L'omission de pageId sélectionne son propre PageStore. subscribe_load_customer=True active le contrôleur serveur nommé.

1. Charger la clé 1 : Mario Rossi apparaît et le statut devient loaded.
2. Charger la clé 2 : Anna Bianchi remplace l'enregistrement et l'ID chargé devient 2.
3. Charger la clé 99 : le statut devient error, avec Customer not found. Anna et son ID chargé restent visibles.
4. Charger la clé 1 à nouveau : l'erreur s'efface et l'enregistrement change.

customer.record contient l'enregistrement. customer?pkey et customer?status sont des attributs de nœud ; customer.error contient l'erreur métier. dataBinder mappe cette branche à view.customer. Le client réagit via des bindings ordinaires.

Publication ok reconnaît la validation et l'acceptation avant l'exécution des abonnés ; ce n'est pas le résultat de la recherche. Les erreurs attendues sont explicitement capturées par le contrôleur et écrites dans Data ; les exceptions inattendues sont enregistrées par le serveur. Il n'y a pas de chemin d'erreur implicite ou de réponse d'achèvement.

Les enregistrements fixes gardent l'exemple exécutable sans base de données. Remplacer read_customer par l'accès à la base de données de l'application. Les contrôleurs s'exécutent actuellement de manière synchrone ; le chargement peut être trop rapide pour être visible.


En cas de succès, le PageStore publie customer_loaded à l'expéditeur validé page_id. Le subscribe_customer_loaded dataController du navigateur écrit la notification branche affichée comme **Événement serveur**. En utilisation interpage, ceci apparaît dans l'expéditeur, alors que le binder met à jour le destinataire. L'acceptation et cet événement sont indépendants.

Le contrôleur du navigateur lit aussi _subscription_metadata.pageId et affiche
**Événement serveur — ID PageStore**. Le serveur fournit l'identité du magasin source séparément de la charge utile de l'application ; ce n'est pas l'ID destinataire du navigateur.
