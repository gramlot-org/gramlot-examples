# Organiser les champs avec formlet

**Essayez ceci:** Basculez entre une et deux colonnes. Les mêmes champs se déplacent sans perdre leurs valeurs ; la note conserve son propre paramètre de position d'étiquette.

Organiser les champs en colonnes et partager les paramètres d'étiquette. Le changement de disposition préserve chaque champ et son brouillon.

**Utilise:** les collections 0.3 inputs et layout, labelbox et les liaisons Source/Data. Aucune base de données, service d'enregistrement de formulaire ou points de terminaison.

<details>
<summary>Plus de détails</summary>

`formlet` dimensionne automatiquement les étiquettes à gauche selon l'étiquette la plus large de chaque colonne rendue, sans largeurs d'étiquette fixes. Il fournit une grille et des `lbl_*` / `box_*` valeurs par défaut partagées. La déclaration propre d'un champ l'emporte. Les valeurs par défaut contenant des pointeurs se résolvent dans la portée Data du formlet. Les mises à jour de disposition préservent les mêmes contrôles, le focus et le texte non validé. `columns` accepte un entier ou une liste de pistes CSS ; `col_min_width` sélectionne une grille adaptative, comme le montre GroupBox. Utilisez les paramètres de la galerie pour afficher un aperçu d'autres positions d'étiquette.

**Données d'exemple:** `02-formlet_data.tytx` fournit le Bag initial en Python et JavaScript. Les valeurs par défaut de l'interface initialisent l'état de l'interface utilisateur ; les liaisons gèrent les modifications ultérieures.

</details>
