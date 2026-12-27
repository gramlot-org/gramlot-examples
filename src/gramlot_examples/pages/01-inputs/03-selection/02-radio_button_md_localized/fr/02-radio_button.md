# Boutons radio individuels

**Essayez ceci:** Sélectionnez Standard, Express et Point de retrait tour à tour. Leurs booléens s'excluent mutuellement au sein d'un groupe ; le choix indépendant appartient à un autre groupe.

Chaque bouton radio lie son propre booléen. Un groupe partagé rend les choix mutuellement exclusifs ; un groupe séparé reste indépendant.

**Utilise:** la collection d'entrée 0.3, labelbox partagée, Source, Data et bindings. Aucun appel de point de terminaison, magasins ou moteur de validation.

<details>
<summary>Plus de détails</summary>

`radioButton` utilise un booléen par contrôle ; `group` nomme le groupe exclusif au sein du formulaire Source actuel (ou de la page). Sélectionner Express écrit `express=True` et efface le pair sélectionné. Utilisez les flèches entre les choix ou cliquez sur les libellés. Comparer avec w03 : `radioButtonText` stocke plutôt un code sélectionné. Ce sont deux contrats de valeur différents.

Tous les contrôles utilisent `lbl`, `lbl_position` (TL par défaut ; un pointeur le fait suivre Data) et le `lbl_`/`box_` préfixes de style partagés. Désactivez les contrôles pour comparer leur comportement commun. Les variantes de disposition des étiquettes sont dans Paramètres (⚙) en bas de la galerie.

**Données d'exemple:** `02-radio_button_data.tytx` fournit le Bag initial en Python et JavaScript. Les valeurs par défaut de l'interface initialisent l'état de l'interface utilisateur ; les bindings gèrent les modifications ultérieures.

</details>
