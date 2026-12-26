# Annotations d'image

> **Ce que vous apprenez**
>
> Annoter une image avec un `drawingPane`. Le composant fournit sa barre d'outils
> et écrit les formes modifiables directement dans un Data Bag.

## Essayez

Choisissez **Flèche**, **Dessiner** ou **Cercle** et traînez sur le plan. Choisissez **Texte**,
cliquez sur l'image, tapez une note et appuyez sur Entrée. Échap annule l'édition de texte. Utilisez **Sélectionner** pour déplacer une annotation ; double-cliquez sur une note de texte pour l'éditer.
**Couleur** et **Épaisseur du trait** modifient l'annotation sélectionnée et les traits suivants.
**Supprimer** supprime l'annotation sélectionnée.

Ouvrez Inspector et inspectez `drawing.annotations` dans Data en dessinant ou en déplaçant une annotation. L'image reste inchangée : les annotations sont une superposition séparée. Vous pouvez détacher Example, Explanation et Code pour les comparer côte à côte ; fermer un panneau détaché le remet dans son onglet.

## Le code essentiel

`datapath="drawing"` donne à l'exemple sa propre zone Data. Le chemin relatif
`.annotations` appartient à cette zone. Le companion `06-drawing_data.tytx`
l'initialise comme un **Bag**, chargé par la galerie avant l'exécution de la page.
`drawingPane` édite ce Bag original ; la page n'a besoin d'aucun code d'initialisation.

`image=IMAGE` fournit un petit plan d'étage SVG autonome, donc cet exemple n'a besoin d'aucun serveur d'images. Remplacez cette constante par votre propre URL d'image.
`annotations="^.annotations"` lie le composant au Bag original. Le composant fournit ses outils ; la page n'implémente pas d'événements de dessin ni ne duplique la barre d'outils. `height="480px"` réserve une zone d'édition utilisable.

## Ce que contient le Bag

Chaque annotation est un Bag enfant avec un type, des coordonnées, une couleur et une épaisseur de trait. Les flèches stockent leurs deux extrémités ; les cercles stockent un centre et un rayon ; les traits à main levée stockent une liste de points ; les annotations de texte stockent leur texte et leur position. Les coordonnées font référence aux dimensions d'image d'origine, donc redimensionner la vue ne modifie pas la géométrie enregistrée. Éditer ou supprimer une forme met à jour ce Bag.

Cet exemple conserve les annotations **uniquement dans les Data de la page actuelle**. Il ne télécharge pas l'image, n'aplatit pas les annotations dans celle-ci ni ne sauvegarde sur un serveur. Recharger la page commence avec un Bag vide. La persistance sur serveur est une étape séparée.
