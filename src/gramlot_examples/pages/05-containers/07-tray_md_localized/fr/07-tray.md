# Espace de travail en plateau

Organisez un petit espace de travail sans reconstruire son contenu. Les quatre cartes contiennent des widgets ordinaires : une disposition avec bordure et onglets, deux curseurs, une liste de contrôle et un éditeur de notes. Chaque assistant construit une carte ; une boucle compose l'espace de travail.

## Essayez

1. Modifiez la note et le champ Propriétaire. Déplacez une carte par son titre sombre, puis redimensionnez-la avec la poignée en bas à droite. Vos modifications et les onglets actifs restent en place.
2. Sélectionnez une carte, puis Maj+cliquez sur une autre. La bordure affiche la sélection. Déplacez un titre sélectionné pour les déplacer ensemble, en conservant leur distance. Vous pouvez également faire glisser depuis l'espace vide du plateau pour entourer plusieurs cartes. Maj ajoute à la sélection ; Échap annule le rectangle.
3. Rapprochez deux cartes : sur la même couche, elles s'arrêtent au contact. Ouvrez l'icône des couches en haut à droite et choisissez une couche d'entier différente (−10 à +10). Les cartes sur des couches différentes peuvent se chevaucher ; les nombres plus grands apparaissent au-dessus. Un changement de couche qui causerait un chevauchement est refusé.
4. Faites pivoter à partir de la poignée en haut à gauche ; modifiez le zoom à l'aide de l'autre icône en haut à droite. Le contact utilise chaque rectangle extérieur transformé, à l'exclusion des ombres et des coins arrondis. Les champs restent interactifs.
5. Définir **Grille px** et **Maj °** dans la barre d'outils. Maintenez Maj enfoncée en déplaçant, redimensionnant ou faisant pivoter pour vous aligner ; relâchez-la pour un mouvement libre. **Grille** affiche uniquement la grille. Une étape zéro désactive l'accrochage.
6. Choisissez **Enregistrer la disposition**, réorganisez les cartes, puis choisissez **Restaurer**. La position, la taille, la couche, la rotation, le zoom, la sélection et les paramètres de la barre d'outils reviennent à l'instantané. Le contenu des cartes n'est pas annulé.
7. **Verrouiller la disposition** masque les poignées et désactive l'arrangement, tandis que les champs, les onglets et les boutons restent utilisables.

L'espace de travail reste volontairement large sur les écrans étroits : faites défiler pour atteindre toutes les cartes, plutôt que de compresser leurs contrôles dans des colonnes illisibles.

## Qui va où

Le conteneur externe `framePane` fournit une région supérieure pour une `menu(presentation="bar")` ordinaire et un centre pour le `trayPane`. Le plateau gère l'arrangement ; la barre d'outils utilise des liaisons à ses paramètres. Chaque enfant direct a un `node_label` et une `lbl`stables. L'appartenance fournit le chrome des cartes et les poignées d'arrangement.

`storepath="layout"` pointe vers le Data Bag. Chaque enfant utilise son `node_label` comme clé de ligne :

| Chemin | Signification |
| --- | --- |
| `layout.workspace.left`, `.top` | Position en coordonnées du plateau |
| `layout.workspace.width`, `.height` | Taille de la carte non mise à l'échelle |
| `layout.workspace.layer` | Couche d'empilement et de collision |
| `layout.workspace.rotation` | Angle en degrés |
| `layout.workspace.scale` | Facteur de zoom ; 1 signifie 100 % |
| `layout.workspace.selected` | État de sélection |

L'élément frère `07-tray_data.tytx` fournit l'arrangement initial sous forme de Bag. Le contenu de la carte possède ses propres chemins de données (`project`, `mixer`, `checklist`, `memo`). La modification de la géométrie met à jour la présentation DOM des mêmes widgets ; elle ne remplace pas leur Source ni ne les recrée.

## L'enregistrement est une opération Data

L'exemple copie `layout` et `ui` avec `deepcopy()` vers des chemins d'instantané séparés. Restore les recopie. Cela démontre un aller-retour de mise en page **dans la page actuelle**: recharger la page supprime l'instantané. Une application peut sérialiser ce Bag en TYTX et le stocker via sa propre API serveur. L'exemple ne sauvegarde pas silencieusement dans le stockage du navigateur ou le disque.

Utilisez l'onglet Code pour comparer les versions Python et JavaScript. Les assistants sont des fonctions ordinaires : réutilisez-en une sous un chemin de données différent pour lui donner des données indépendantes.
