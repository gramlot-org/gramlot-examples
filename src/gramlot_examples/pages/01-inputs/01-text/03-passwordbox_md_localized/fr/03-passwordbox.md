# Champs de mot de passe

**Essayez ceci:** Entrez un mot de passe fictif dans un champ. L'autre le suit tandis que les deux masquent le texte ; ceci est un exemple de liaison, non un formulaire de connexion.

Deux champs de mot de passe partagent une valeur d'exemple. Le navigateur masque les caractères ; modifier l'un ou l'autre champ met à jour l'autre.

**Utilise:** la collection d'entrée 0.3, la boîte d'étiquettes partagée, Source, Data et les liaisons. Aucun appel de point de terminaison, stockage ou moteur de validation.

<details>
<summary>Plus de détails</summary>

`passwordbox` enveloppe une entrée de mot de passe native. Le masquage change son affichage, non la valeur dans Data : cette leçon utilise un exemple, et l'inspecteur peut la lire. Il a le même comportement de chaîne, d'édition en direct et de boîte d'étiquettes que `textbox`.

Tous les contrôles utilisent `lbl`, `lbl_position` (TL par défaut ; un pointeur le fait suivre Data) et le préfixe partagé `lbl_`/`box_` style. Désactivez les contrôles pour comparer leur comportement commun. Les variantes de disposition des étiquettes se trouvent dans Paramètres (⚙) dans le pied de page de la galerie.

**Données d'exemple:** `03-passwordbox_data.tytx` fournit le Bag initial en Python et JavaScript. Les valeurs par défaut de l'interface initialisent l'état de l'interface utilisateur ; les liaisons gèrent les modifications ultérieures.

</details>
