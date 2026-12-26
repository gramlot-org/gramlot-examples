# Confirmer et cibler les actions

**Essayez ceci:** Exécutez une action directement, puis avec confirmation. Annulez une question pour laisser le résultat inchangé ; les exemples de référence transmettent un nœud Source existant.

Entrez un nom dans **Destinataire**, activer **Demander avant d'exécuter** et choisir **Contrôleur conditionnel**. Le titre et la question utilisent tous deux ce nom. Confirmez pour afficher le message d'accueil, ou annulez pour conserver le résultat précédent.

Le même message d'accueil s'exécute immédiatement, après une question, ou après la collecte d'un nom. Basculez **Demander avant d'exécuter** désactivé et activé pour voir quand la question apparaît. Ensuite, transmettez un paragraphe à un contrôleur en tant que référence Source et lisez son élément DOM.

**Utilise:** Source, Data, boutons, actions en ligne, contrôleurs nommés, ask natif et références locales. Pas de points de terminaison ou de références inter-cadres. Cela revient sur la leçon de bouton antérieure avec les ajouts 0.2.18.

**Essayez:** choisir **Demander un nom**, entrez Grace et confirmez. Le résultat devient Hello Grace ; Annuler conserve l'ancien résultat. Désactivez la case à cocher : les deux boutons conditionnels s'exécutent immédiatement. Activez-la : ils attendent la confirmation. **Champs conditionnels** applique le même choix à une boîte de dialogue avec un champ.

<details>
<summary>Plus de détails</summary>

`action` est une petite expression JavaScript sur le bouton. `ask` appartient à cette action ; `_ask` appartient à son contrôleur imbriqué. Les formes de chaîne utilisent `_ask_if`. La forme de dictionnaire utilise `_if` pour ignorer la boîte de dialogue quand elle est fausse. Ces conditions/actions en ligne nécessitent le CSP permissif de la galerie ; les méthodes de contrôleur nommées restent le choix habituel pour le comportement réutilisable.

Hérité `askIf` n'est pas la condition d'ignorance : `askIf="false"` seul demande toujours. Le bouton dédié démontre cette différence. Basé sur les modificateurs `askOn`/`skipOn` ne sont pas pris en charge. Utiliser `_ask_if`, ou dictionnaire `_if`, quand une condition fausse doit s'exécuter sans demander.

Les deux boutons transmettent `target=target`, et chaque contrôleur reçoit le nœud Source en direct. Le premier contrôleur change le paragraphe via Source. Le deuxième contrôleur obtient l'élément rendu avec `gramlot.dom.getDomNode(target)` et lit son nom de balise. Aucun ne nécessite une recherche d'ID d'application. Ces références restent locales à la page et ne peuvent pas être envoyées en tant que charges RPC ou inter-cadres.

**Exercice:** modifiez le nom initial en Linus et désactivez la case à cocher. **Résultat:** les contrôles conditionnels utilisent Linus sans ouvrir de boîte de dialogue ; aucune collecte de champ n'a eu lieu.

**Exemple de données:** `02-actions_ask_references_data.tytx` fournit le Bag initial en Python et JavaScript. Les valeurs par défaut de l'interface initialisent l'état de l'interface utilisateur ; les bindings gèrent les modifications ultérieures.

</details>
