# Déplacer les nœuds et les branches avec canvasSvg

Les trois groupes sont des éléments frères dans un seul SVG. Chacun a un `moveId`. Les deux `moveParent` valeurs définissent une branche de A passant par B jusqu'à C. Essayez de déplacer A avec Maj pour déplacer l'ensemble du diagramme.

La ligne et la courbe utilisent `moveFrom` et `moveTo` pour suivre leurs extrémités. Lorsque B se déplace, la fin de la ligne et le début de la courbe le suivent. Le premier point de contrôle de la courbe se déplace également avec B.

- Faites glisser B et choisissez **Annuler** pour inverser le déplacement. Choisissez **Rétablir** pour l'appliquer à nouveau. Chaque commande n'apparaît que si elle est disponible.
- Activez **Afficher la grille** et déplacez B entre les lignes. La grille seule laisse le mouvement libre.
- Activez **Magnétisme à la grille**, masquez la grille et faites glisser à nouveau. B s'aligne toujours au pas de grille sélectionné. Modifiez le pas de 10 à 20 unités SVG et faites glisser à nouveau. Lorsque vous déplacez une branche, C garde sa distance par rapport à B.
- Utilisez **Zoom avant** jusqu'à ce que le dessin dépasse la fenêtre d'affichage. Faites glisser l'arrière-plan pour vous déplacer, puis utilisez **Zoom arrière** ou pincez pour modifier l'échelle.
- Choisissez **Restaurer la disposition** pour ramener les nœuds à leurs positions de départ. Le zoom, la position de défilement et les paramètres de grille restent tels qu'ils étaient.

Le canevas fournit la barre d'outils. Le SVG conserve les décalages localement. Liez `moveOffsets` à un chemin Data lorsqu'une autre partie de la page a besoin de ces décalages.
