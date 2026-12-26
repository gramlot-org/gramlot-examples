# Images modifiables

Choisissez une image PNG, JPEG ou WebP, ajustez son cadrage et confirmez. Le premier contrôle stocke une URL de données PNG dans le Bag de données de la page. Le second envoie le PNG via l'opération de téléchargement de l'application. Cette démonstration retourne une URL de données temporaire et ne persiste pas l'image ; une application peut plutôt stocker les octets en tant que fichier serveur ou dans sa base de données et retourner une URL affichable.

La page joint explicitement le fournisseur de caméra du navigateur. Si l'accès à la caméra est disponible, **Prendre une photo** ouvre un aperçu en direct ; la caméra s'arrête après la capture ou l'annulation et l'image s'ouvre dans le même éditeur. Les permissions du navigateur et un contexte sécurisé sont requis.

Lorsque la capture d'écran est disponible, **Capturer l'écran** ouvre le sélecteur du navigateur. Sélectionnez un écran, une fenêtre ou un onglet ; le partage s'arrête après une frame et le même éditeur vous permet de cadrer le résultat. Les permissions du navigateur et du système d'exploitation peuvent être requises.

Les téléchargements nécessitent un serveur qui les accepte. Le serveur Kajenn et le serveur Uvicorn Python de `gramlot-gallery` les acceptent. L'export sans serveur les accepte aussi. Les galeries publiques hébergées, les autres serveurs Python et le serveur Node.js/Bun ne les acceptent pas : là **Télécharger** marque chaque fichier « Le téléchargement n'est pas disponible dans cet environnement ». La ligne sous **Téléchargement d'application** indique quel cas s'applique ; le **Navigateur uniquement** contrôle fonctionne dans les deux.
