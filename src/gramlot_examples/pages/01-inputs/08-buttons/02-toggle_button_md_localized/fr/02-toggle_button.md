# Boutons bascule et état de sélection

**Essayez:** Basculez Enabled et comparez sa case à cocher. Essayez ensuite Read only et Disabled : l'état de la commande et la possibilité de la modifier sont des préoccupations distinctes.

Un bouton de commande et une case à cocher partagent un booléen. La LED et aria-pressed suivent Data.

**Utilise:** les composants de commande intégrés, Source, Data et le moteur d'action partagé ; l'exemple de bascule utilise également les entrées et la mise en page. Pas de points de terminaison ni de base de données.

<details>
<summary>Plus de détails</summary>

`toggleButton(value="^enabled")` écrit un booléen via l'adaptateur Data partagé. La LED et aria-pressed exposent l'état actuel ; Espace et Entrée activent le bouton interne natif. L'état change avant son action optionnelle ; une confirmation d'action n'annule pas le changement d'état. Readonly et disabled bloquent le basculement par l'utilisateur, tandis que Data externe peut toujours modifier l'état.

**Exemple de données:** `02-toggle_button_data.tytx` fournit le Bag initial en Python et JavaScript. Les valeurs par défaut de l'interface initialisent l'état de l'interface utilisateur ; les liaisons gèrent les modifications ultérieures.

</details>
