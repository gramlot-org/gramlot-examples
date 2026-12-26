# Régions de bordure et diviseurs

**Essayez ceci:** Redimensionnez Filtres et Détails lors de la modification du client. Le centre prend l'espace restant et le résumé suit les Données acceptées.

Imaginez un écran de client : des filtres à gauche, un formulaire au centre et un résumé à droite. Vous voulez que les gens donnent plus d'espace au formulaire sans devoir fermer leur travail. C'est ce qu'un **borderContainer** vous aide à construire.

Une *région* est simplement l'une de ses zones : haut, bas, gauche, droite ou centre. Le centre prend l'espace qui reste. Vous n'avez pas à calculer sa largeur vous-même.

## Essayez

Commencez par faire glisser la fine ligne à côté des filtres. Cette ligne est un **diviseur**. Lorsque les filtres s'élargissent, le formulaire rétrécit. Relâchez-le où vous êtes à l'aise : vous avez modifié la mise en page, pas le formulaire.

Entrez maintenant un nom de client d'au moins deux caractères et quittez le champ. Regardez le résumé. Il affiche votre nouveau nom car les deux endroits utilisent la même valeur stockée. Dans Gramlot, ces valeurs partagées sont appelées **Data**.

Pour un contraste utile, entrez une seule lettre. Le champ signale que le nom est trop court, tandis que le résumé conserve le dernier nom accepté. Redimensionnez à nouveau le volet : même la modification inachevée et invalide reste dans le champ. Le déplacement d'un séparateur ne reconstruit pas l'éditeur.

## Comment vous construiriez ceci

Commencez par créer un borderContainer. Ajoutez un contentPane pour chaque région dont vous avez besoin. Pour un volet de gauche, réglez la région sur gauche, choisissez une largeur de départ et activez le diviseur. Ajoutez un autre volet avec la région définie au centre pour le formulaire principal. C'est la mise en page : aucune formule de redimensionnement pour le centre n'est nécessaire.

Les tailles minimales et maximales gardent un volet utile quand quelqu'un fait glisser trop loin. Un utilisateur au clavier peut concentrer un diviseur et utiliser ses touches fléchées.

## Emportez une idée avec vous

Un conteneur organise l'espace ; les champs continuent à posséder leur état d'édition. Utilisez **Code** quand vous voulez trouver les déclarations de région, puis revenez à l'exemple et essayez une largeur différente. Ensuite, **Bordures imbriquées** montre comment une zone peut contenir une mise en page qui lui est propre.

**Données d'exemple:** `01-border_data.tytx` fournit le Bag initial en Python et JavaScript. Les valeurs par défaut de l'interface initialisent l'état de l'interface utilisateur ; les liaisons gèrent les modifications ultérieures.
