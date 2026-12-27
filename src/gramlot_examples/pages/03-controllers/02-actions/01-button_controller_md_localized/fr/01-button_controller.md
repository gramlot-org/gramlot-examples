# Exécuter un contrôleur depuis un bouton

**Essayez:** Appuyez sur le premier bouton normalement, puis avec Maj ou Alt. Son contrôleur imbriqué reçoit le nombre de clics et les modificateurs ; les autres boutons déclenchent les chemins Data.

Un contrôleur à l'intérieur d'un bouton s'exécute quand vous cliquez dessus. Vous apprenez comment le bouton fournit les paramètres de clic, incluant les touches de modification, à l'action.

**Utilise:** La liaison de données et les contrôleurs de boutons locaux.

<details>
<summary>Plus de détails</summary>

**Objectif:** Utiliser un seul mécanisme de bouton déclaré et inspecter ses paramètres de clic.

**Avant cette leçon:** [c02 · Controller](../01-logic/02-controller.md), [c05 · Node methods](../01-logic/05-node_methods.md).

## Lire la page

Le premier bouton a un contrôleur imbriqué ; les autres utilisent `fire` ou `fire_<name>`. La précédence des mécanismes n'est pas un choix : combiner des mécanismes sur un bouton est une erreur. Un mécanisme en fait un bouton non-soumission.

```python
button = nested.button("Press me, also with Shift or Alt", id="press")
button.dataController("this.SET('.clicks', button_counter)")
```

Cet extrait réduit porte sur le compteur ; la page fournie écrit également les touches de modification. `button_counter`, les booléens de modification et `_evt` sont fournis par Gramlot.

Python construit Source sur le serveur ; son équivalent JavaScript le construit sur Node/Bun ou dans un Worker autonome. Les liaisons, les actions et toute Logique s'exécutent dans le navigateur ; les chaînes Python contenant du JavaScript ne sont pas exécutées par Python.

## Essayez et prédisez le résultat

1. Cliquez sur le premier bouton avec Maj : compteur 1 et touches Maj.
2. Cliquez sur Enregistrer avec Alt : le résultat dit « déclenché avec Alt ».
3. Cliquez sur Enregistrer et fermez sans modificateurs : le journal reçoit « enregistrer, fermer » dans l'ordre de déclaration.

## Modifiez et vérifiez vous-même

Ajoutez un autre clic au premier bouton sans modificateurs.

**Réponse:** le compteur est 2 et touches devient aucune. Vous n'avez pas écrit de routine d'incrémentation de compteur ou extrait les modificateurs de l'événement du navigateur vous-même.

## Le même exemple à travers les étapes

Dans le suivant **0.2.14** [c11 · Call on click](../../04-rpc/01-server_calls/03-call_on_click.md), le même motif de bouton imbriqué utilise `dataRpc` pour un appel serveur. Le framework fournit la distribution, la gestion des réponses/erreurs et le placement des résultats, donc un contrôleur de clic n'a pas à coordonner la requête lui-même. Les deux étapes restent explicites ; les actions locales n'impliquent pas soudainement la persistance du serveur.

## Limites et étape suivante

Le compteur appartient au bouton et persiste lors d'une reconstruction de ce nœud ; un bouton nouvellement créé n'est pas la même identité. N'ajoutez pas d' `action` au bouton contrôleur imbriqué existant.

Continuer avec [c07 · Events](../03-events/01-events.md). Consultez aussi le [guide de liaison de données](https://gramlot.readthedocs.io/en/latest/docs/public/097-data-binding.html#gc-095-075) qui explique le contrat complet.

**Données d'exemple:** `01-button_controller_data.tytx` fournit le Bag initial en Python et JavaScript. Les valeurs par défaut d'interface initialisent l'état de l'interface utilisateur ; les liaisons traitent les modifications ultérieures.

</details>
