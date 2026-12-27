# Publier à partir d'une famille de pages

La même leçon client s'exécute dans une iframe directe, à l'intérieur d'une iframe intermédiaire, et dans des fenêtres connectées ouvertes indépendamment. La galerie est la page primaire : elle possède le seul WebSocket physique. Les fenêtres ouvertes conservent leur ouvreur via rel="opener" ; elles appartiennent à la même famille Gramlot.

1. Charger le client 1 dans l'iframe directe.
2. Charger le client 2 dans l'iframe imbriquée. L'iframe directe affiche toujours le client 1.
3. Ouvrir une fenêtre client connectée et charger le client 2 là.
4. Utiliser Ouvrir une copie connectée à l'intérieur de l'iframe imbriquée, puis dans la nouvelle fenêtre,
   pour créer une autre génération. Charger le client 1 puis essayer 99.
5. Fermer une fenêtre intermédiaire : ses propres fenêtres enfants se ferment ; les cadres frères
   restent utilisables. Fermer la galerie primaire ferme tous les descendants connectés.

Chaque page client a un pageId distinct et son propre Bag PageStore. Son bouton utilise gramlot.publish({topic: 'load_customer', server: true}, {pkey}') inchangé. Le protocole familial partagé achemine la publication via les parents vers la primaire puis le serveur. L'omission de pageId cible le magasin de l'expéditeur, non celui de la primaire. L'acceptation et les modifications du liant reviennent à l'enfant correct.

Le PageStore client et son contrôleur abonné se trouvent dans la leçon précédente, 02_customer_lookup.py. Le conteneur intermédiaire est 04_nested_branch.py ; il n'ajoute aucun code de transport ou de messagerie d'application. Toute l'interface utilisateur est une Source Gramlot ordinaire. Aucun worker, WebSocket construit manuellement ou protocole postMessage parallèle n'est utilisé.

Pour inspecter le transport, ouvrez le panneau réseau du navigateur pour la primaire : il y a un WebSocket vers gramlot/store. Les pages enfants n'ouvrent pas leurs propres sockets.
