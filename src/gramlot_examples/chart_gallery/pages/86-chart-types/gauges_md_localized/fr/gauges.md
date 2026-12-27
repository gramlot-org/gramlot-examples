# Jauges

Affiche une valeur sur un cadran à aiguille, un anneau de progression ou un arc en demi-cercle.

## Essayer

Déplacer **Valeur**. Les trois jauges en haut la suivent. Définir **Valeur** au-dessus **Max** ou en dessous **Min**: le cadran s'arrête à sa limite, le texte affiche toujours la valeur réelle. Modifier **Min** et **Max** pour redimensionner le cadran.

Modifier **Seuils**. Chaque paire `value:color` commence une couleur à cette valeur et s'applique vers le haut. En dessous de la première valeur, la jauge utilise l'accent du thème. Une couleur est un nom ou un code hexadécimal, car les virgules séparent les paires. Écrire `0:#67c23a,65:#e6a23c,85:#c23531` pour un début vert.

Modifier **Masque**. `{}` représente la valeur : `{} %`, `{} of 100`, `CPU {}`.

Choisir **Présentation**. Cela définit la présentation de la jauge inférieure. Les trois jauges en haut fixent les leurs : `needle`, `ring` et `arc`.

La jauge inférieure lit `^.cpu?percent`: la valeur est l'attribut `percent` du nœud Data `.cpu`, et son curseur écrit cet attribut.

## Lire les déclarations

- `gauge('^.value', ...)` prend la valeur du nœud comme premier argument, comme `span`. La jauge n'écrit jamais Data.
- `min`, `max`, `mask`, `thresholds`, `presentation` et `caption` acceptent `^` les liaisons. Un changement redessine la jauge.
- `^.cpu?percent` pointe vers un attribut d'un nœud Data. `gauges_data.tytx` définit sa valeur initiale à 38.
- Une Data vide affiche un avis d'information, Aucune valeur, avec Plus d'infos ; jamais un zéro.
- Les couleurs, l'arrière-plan et le texte suivent le thème clair ou sombre.

## Ce que cela enseigne

Une valeur ne nécessite pas de lignes ni de magasin. L'élément lit la même syntaxe de pointeur que tout autre nœud et conserve ses paramètres dans Data, ce qui permet à un contrôleur ou un formulaire de les modifier.
