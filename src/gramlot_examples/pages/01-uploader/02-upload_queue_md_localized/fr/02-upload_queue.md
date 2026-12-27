# File d'attente de téléchargement et métadonnées

Choisissez deux fichiers et sélectionnez chaque nom de fichier dans la file d'attente. Entrez un titre et une description pour chacun, puis sélectionnez le premier fichier à nouveau pour voir ses propres valeurs. **Télécharger** envoie chaque fichier avec les champs qui appartiennent à sa ligne. Le formulaire devient en lecture seule après le début d'un transfert.

L'exemple utilise le téléchargeur partagé, une `selectedPath` liaison de données et des contrôles Gramlot ordinaires avec un chemin de données réactif. L'application déclare les champs et les valide dans son opération de téléchargement. Elle compte les octets et retourne les champs mais ne **persiste** pas le contenu des fichiers. Chaque fichier est limité à 1 Mio.

Les téléchargements nécessitent un serveur qui les accepte. Le serveur Kajenn et le serveur Python Uvicorn de `gramlot-gallery` acceptent les téléchargements. L'export sans serveur les accepte aussi. Les galeries publiques hébergées, les autres serveurs Python et le serveur Node.js/Bun ne les acceptent pas : il y a **Télécharger** marque chaque fichier « Le téléchargement n'est pas disponible dans cet environnement ». La ligne en haut de la page indique quel cas s'applique ; le choix des fichiers et l'édition de la file d'attente fonctionnent dans les deux cas.
