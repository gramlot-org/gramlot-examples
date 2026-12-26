# Curseur vertical

**Essayez:** Déplacez le curseur vertical du bas vers le haut. Le curseur horizontal et l'affichage numérique suivent la même valeur de 0 à 100.

Les curseurs vertical et horizontal partagent le même niveau. Le minimum vertical est en bas et le maximum en haut.

**Utilise:** la collection d'entrée 0.3, la boîte d'étiquettes partagée, Source, Data et les liaisons. Aucun appel de point de terminaison, stockage ou moteur de validation.

<details>
<summary>Plus de détails</summary>

`verticalSlider` partage le contrat numérique et d'édition de `horizontalSlider`. Le mode d'écriture CSS standard confère son orientation verticale à la plage native ; la valeur augmente vers le haut. Essayez ArrowUp et ArrowDown, puis déplacez l'étiquette. Home/End suivent le comportement du mode d'écriture natif du navigateur : WebKit et Chromium peuvent sélectionner des points de terminaison opposés. Le curseur horizontal compagnon montre que l'orientation ne change pas la valeur Data.

Tous les contrôles utilisent `lbl`, `lbl_position` (TL par défaut ; un pointeur le fait suivre Data) et le préfixe de style partagé `lbl_`/`box_` . Désactivez les contrôles pour comparer leur comportement commun. Les variantes de disposition d'étiquettes se trouvent dans Paramètres (⚙) dans le pied de page de la galerie.

</details>
