# Boutons déroulants et menus de commande

**Essayez:** Ouvrez Exporter et choisissez CSV. Répétez en maintenant Maj enfoncée : la commande devient aussi l'action principale. L'élément indisponible ne peut pas s'exécuter.

La surface principale s'exécute ; la flèche ouvre le menu. Maj+sélection pour exécuter une commande et en faire la valeur par défaut.

**Utilise:** les composants de commande intégrés, Source, Data et le moteur d'action partagée. Aucun point de terminaison ni base de données.

<details>
<summary>Plus de détails</summary>

`dropDownButton` est une commande divisée : la surface principale n'ouvre jamais son menu. La flèche l'ouvre ; les touches fléchées, Début/Fin et Échap naviguent ou le ferment. La sélection normale s'exécute uniquement ; Maj+sélection s'exécute et change l'action/caption par défaut. `persist=True` nécessite un identifiant stable et enregistre le code de l'élément pour cette URL de page dans le stockage du navigateur. Aucun élément exécutable n'est stocké. Au toucher, la sélection ordinaire s'exécute ; définir une valeur par défaut nécessite actuellement Maj. C'est un menu plat local, sans menus imbriqués ni barres de boutons.

**Exemple de données:** `03-dropdown_button_data.tytx` fournit le Bag initial en Python et JavaScript. Les valeurs par défaut de l'interface initialisent l'état de l'interface utilisateur ; les liaisons traitent les modifications ultérieures.

</details>
