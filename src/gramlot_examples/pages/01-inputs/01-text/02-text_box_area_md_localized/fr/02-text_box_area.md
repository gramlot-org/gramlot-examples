# Champs de texte multiligne

**Essayez:** Modifiez l'une ou l'autre note. Les deux champs multilignes partagent le même texte ; Options vous permet de comparer l'édition en direct avec les mises à jour après avoir quitté le champ.

Deux champs multilignes partagent une note. Basculez l'édition en direct ou désactivez les contrôles tout en conservant le texte et la sélection.

**Utilise:** la collection d'entrée 0.3, labelbox partagée, Source, Data et bindings. Aucun appel de point de terminaison, stockage ou moteur de validation.

<details>
<summary>Plus de détails</summary>

`textBoxArea` enveloppe une textarea native ; `rows` et `cols` définissent sa taille visible. Avec l'édition en direct désactivée, quittez le champ pour valider. Avec elle activée, le deuxième champ suit chaque modification. La `textarea` native reste disponible dans les premières leçons HTML.

Tous les contrôles utilisent `lbl`, `lbl_position` (TL par défaut ; un pointeur le fait suivre Data) et le préfixe de style partagé `lbl_`/`box_` . Désactivez les contrôles pour comparer leur comportement commun. Les variantes de disposition des étiquettes se trouvent dans Paramètres (⚙) dans le pied de page de la galerie.

**Données d'exemple:** `02-text_box_area_data.tytx` fournit le Bag initial en Python et JavaScript. Les valeurs par défaut de l'interface initialisent l'état de l'interface utilisateur ; les bindings gèrent les modifications ultérieures.

</details>
