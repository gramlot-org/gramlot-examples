# Plateau de galerie

Commencez par un espace de travail vide. La barre d'outils lit le catalogue de galerie ; sélectionnez un exemple et appuyez sur **Ajouter** pour l'ouvrir dans une carte à **65 % de zoom**. Ajoutez deux fois le même exemple pour comparer des copies indépendantes.

## Essayez

1. Ajoutez un exemple de champ de texte et un exemple de curseur. Rien ne se charge avant d'appuyer sur Ajouter.
2. Modifiez un champ. Faites glisser la carte par son titre, redimensionnez à partir de la poignée inférieure droite, puis revenez au champ : sa valeur est conservée.
3. Utilisez le contrôle de zoom de la carte pour l'agrandir. L'iframe se redimensionne avec la carte ; le défilement normal de la page reste disponible lorsque son contenu nécessite plus d'espace.
4. Ajoutez d'autres exemples. Les cartes commencent en deux colonnes et l'espace de travail s'agrandit verticalement. Faites défiler l'espace de travail pour atteindre les lignes suivantes.
5. Modifiez le calque d'une carte pour chevaucher un autre. Sur le même calque, les cartes s'arrêtent au contact. Chaque carte utilise les contrôles de sélection, rotation et redimensionnement standard du plateau.

Le plateau et le carrousel sont exclus du sélecteur pour éviter d'intégrer récursivement le sélecteur lui-même. La liste inclut les leçons de galerie communes, pas les outils spécifiques à l'hôte ni les plugins mobiles natifs.

## Trois petites responsabilités

`main` compose une `framePane`: une barre d'outils de menu ordinaire au-dessus d'une `trayPane`. `example_picker` construit des choix groupés à partir du catalogue partagé, sans dupliquer sa liste.

Le compagnon `_data.tytx` initialise un Bag de disposition vide et un décompte de carte zéro. Aucune leçon n'est chargée initialement.

Le JavaScript partagé `addExample` controller écrit une ligne de géométrie dans `galleryTray.layout`, indexée par le `node_label`. `scale=0.65` est stockée à côté de la position, la taille, le calque et la rotation. Il crée ensuite la carte et son iframe via le Builder du navigateur. Aucune construction DOM ni registre d'état séparé n'est nécessaire.

Chaque carte contient une iframe. Le contrôleur de navigateur partagé définit `src_wrapper: 'data'` sur l'iframe afin que l'enfant charge ses propres données initiales sans répéter les onglets de galerie. Cette page possède sa propre Source, Data et Logic Gramlot ; le parent possède uniquement l'arrangement des cartes. Le déplacement ou le redimensionnement modifie la présentation de la carte existante, en conservant la même iframe et sa page active. Le rechargement du plateau abandonne ces pages ; cet exemple ne persiste pas leur contenu.

Les titres du catalogue et les URL fournies par l'hôte sont des valeurs dynamiques, ils utilisent donc une petite `dataSetter`. Les données d'exemple ordinaires restent dans la `_data.tytx`de chaque leçon choisie. Le `gallery_urls`/`galleryUrls` le mappage permet aussi à l'exporteur de documentation de fournir ses URL de pages autonomes.

Utilisez les trois commandes à gauche du titre d'une carte pour la rotation, le zoom et la couche. La croix à droite supprime cette carte et son entrée de mise en page ; les autres cartes conservent leur contenu actif. Le compteur suit le Bag de mise en page. Les cartes nouvellement ajoutées ont des clés nouvelles, donc ajouter après suppression ne remplace pas une carte survivante.

## Étiquettes de champ

`lbl` déclare l'étiquette visible et l'associe à l'entrée via la boîte d'étiquette partagée. Aucune étiquette HTML séparée ni nom ARIA répété n'est nécessaire.
