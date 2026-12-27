# FrameGrid

Le cadre joint une grille en lecture seule aux barres de commandes ordinaires. Modifiez le thème, les couleurs ou le mode clair/sombre dans la **galerie Paramètres**: la page suit la galerie sans son propre sélecteur de thème.

## Essayez

- Cliquez sur un en-tête de colonne pour trier ; Maj+clic ajoute des critères avec des priorités visibles.
- Faites glisser une ligne pour définir l'ordre manuel. Cela modifie les indices de cette vue et efface le tri,
  tandis que l'ordre physique du nœud Bag reste inchangé.

- Faites défiler horizontalement les détails de la commande, la livraison et les alternatives. Le
  curseur appartient aux lignes, sous les en-têtes.
- Utilisez **Mettre à jour le premier prix**: la commande atteint la grille centrale et met à jour
  sa première ligne dans le Data Bag. **Supprimer la dernière ligne** met également à jour le décompte.
- Rétrécissez l'aperçu. La barre d'outils partagée déplace son groupe d'actions dans le débordement.
- Faites glisser un en-tête de colonne pour le déplacer. Il conserve son groupe d'origine : la bande colorée
  se divise en exécutions contiguës et se rejoint quand ses colonnes deviennent adjacentes.
- Faites glisser le bord droit d'un en-tête pour redimensionner ; Échap annule l'aperçu. Les touches fléchées sur
  la poignée de redimensionnement ajustent la largeur ; Alt+Flèche sur l'en-tête déplace la colonne.
- Les notes utilisent la `white_space='pre-wrap'` propriété. Groupe `background` et
  `color` utilisent des variables de palette, donc les bandes suivent le thème de la galerie.
- Faites glisser le bord inférieur d'un numéro de ligne pour ajuster la hauteur de cette ligne individuelle.
  Double-clic ou Accueil restaure la hauteur automatique ; Flèche haut/bas l'ajuste et
  Échap annule un glissement actif. Les autres lignes et grilles conservent leurs propres hauteurs.
- Ouvrez le code pour comparer le `main`, la structure des colonnes et les barres.

## Lisez le code

`frameGrid(...)` retourne un cadre ordinaire. `frame.grid.struct()` déclare les colonnes ; `frame.top` et `frame.bottom` contiennent `menu(presentation='bar')`. Les groupes, espaceurs et routage des commandes sont les mêmes mécanismes que les autres leçons de barre d'outils.

### Où chaque mot-clé va

`frameGrid` reçoit les mots-clés de deux éléments et les achemine par liste :

- Un mot-clé sans préfixe que la grille déclare en tant que paramètre va à la grille :
  `storepath`, `rowMode`, `rowHeaders`, `rowResize` et `selfDragRows` ici.
- Tous les autres mots-clés vont au cadre : `datapath`, `height`, `id`, `border` et
  les autres attributs de style.
- `grid_<name>` force n'importe quel attribut sur la grille et `frame_<name>` sur le cadre ;
  le préfixe est supprimé. Cette page utilise `grid_id` pour l'id de la grille et
  `grid_selfsubscribe_updateFirst` pour abonner la grille aux deux commandes ;
  `frame_overflow` définit le débordement du cadre.
- Donner le même nom deux fois, par exemple `rowHeaders` et `grid_rowHeaders`, est une
  erreur.

La liste suit les paramètres déclarés de la grille, donc un nouveau paramètre de grille est acheminé sans modifier `frameGrid`. Le même appel définit la grille, la trame et les commandes sans `frame.grid.set_attr(...)`.

Le `_data.tytx` contient douze commandes d'exemple comme attributs de ligne.
`rowMode='attributes'` rend cela explicite. Les montants sont des champs d'exemple; `rowHeaders=True` génère les numéros de ligne avec le style d'en-tête partagé et les conserve en séquence après la suppression. Le petit gestionnaire de mise à jour recalcule ses montants d'exemple manuellement; la leçon des formules montre comment une colonne les calcule.

La structure est une donnée ordinaire: `view_0.rows_0` contient les nœuds de cellule ordonnés et
`info.columnsets` contient les définitions de groupe. Chaque cellule conserve sa `columnset`
référence; le redimensionnement écrit son `width`. La déclaration Python imbriquée est consommée par le setter de données dans cette représentation héritée. Il n'y a pas de tableau d'ordre séparé, et les modifications sont visibles dans l'Inspector de la galerie.

`rowResize=True` active ces gestes. Les hauteurs manuelles appartiennent à cette instance de grille et se réinitialisent lors du rechargement de l'exemple; les données partagées restent inchangées.

Les valeurs de ligne ne sont pas directement modifiables. La sélection, les formules et les totaux ont leurs propres leçons; les colonnes gelées et un configurateur ne font pas partie de cet exemple. Le rechargement de l'exemple restaure ses données d'exemple; les boutons ne sauvegardent pas dans une base de données.


## Rechercher dans la collection

`frameGrid(searchOn=True, ...)` ajoute le contrôle de recherche partagé dans la barre supérieure. Choisissez **Toutes les colonnes** ou une colonne de son menu. Les recherches de texte sont des expressions régulières insensibles à la casse: essayez `lamp|desk` sous Produit. Pour Qté ou Prix unitaire, utilisez une comparaison: `> 2`, `<= 100`, `= 4`, `! 0` (également `# 0` et `!= 0`). La ponctuation numérique suit la locale du navigateur. Une expression incomplète affiche une erreur et conserve le dernier résultat accepté.

La vue de collection de chaque grille possède son filtre et son tri. Le tri s'applique toujours à la collection complète; effacer la recherche restaure toutes les lignes dans leur ordre logique actuel. Le glisser de ligne conserve les lignes masquées et efface les critères de tri, comme il le fait sans filtre. Modifier une valeur correspondante dans Data peut ajouter ou supprimer cette ligne du résultat visible. Le filtrage ne supprime pas, ne copie pas les enregistrements et n'écrit pas les métadonnées de tri dans le Bag métier.

Pour un menu restreint, utilisez `searchOn='Product:product,Quantity:quantity'`; la `searchOn='*LRN'` sélectionne les colonnes numériques. Les colonnes de date utilisent des comparaisons telles que `>= 28/10/2026` dans une locale italienne. Un champ de recherche complet peut être effacé avec son bouton d'effacement ou la touche Échap.
