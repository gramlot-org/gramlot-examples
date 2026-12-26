# Choisir et lier une couleur

**Essayer:** Choisissez une couleur et comparez les deux sélecteurs avec l'échantillon. Les trois affichent la même valeur de couleur.

Choisissez une couleur dans l'un ou l'autre sélecteur. Les deux contrôles et l'échantillon suivent la même valeur Data.

**Utilise:** la collection d'entrée 0.3, labelbox partagée, Source, Data et liaisons. Aucun appel d'endpoint, stockage ou moteur de validation.

<details>
<summary>Plus de détails</summary>

`colorpicker` utilise la boîte de dialogue de couleur native du navigateur et une `#rrggbb` chaîne. Le mode direct utilise les événements d'entrée que le navigateur fournit ; sinon la valeur est validée au changement. L'échantillon utilise une liaison Source style ordinaire. L'apparence de la boîte de dialogue peut varier selon les navigateurs.

Tous les contrôles utilisent `lbl`, `lbl_position` (TL par défaut ; un pointeur le fait suivre Data) et les `lbl_`/`box_` préfixes style partagés. Désactiver les contrôles pour comparer leur comportement commun. Les variantes de disposition des étiquettes sont dans Paramètres (⚙) dans le pied de page de la galerie.

</details>
