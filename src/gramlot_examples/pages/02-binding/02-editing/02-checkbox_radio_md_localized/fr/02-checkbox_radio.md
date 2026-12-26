# Booléens et choix uniques

**Essayez ceci:** Cochez la case, puis sélectionnez une option radio. L'affichage montre le booléen et le code sélectionné stocké dans Data.

Les cases à cocher et les boutons radio contrôlent les valeurs booléennes. Vous apprenez comment représenter les choix oui/non et comment les boutons radio maintiennent un seul choix sélectionné.

**Utilise:** Source, Data, pointeurs et liaison native. Aucun appel de point de terminaison.

<details>
<summary>Plus de détails</summary>

**Objectif:** Modélisez les cases à cocher et un groupe radio comme Data booléen.

**Avant cette leçon:** [b04 · Édition native](01-native_editing.md).

## Lire la page

La liaison d'une case à cocher `value` est booléenne. Chaque radio a un chemin booléen distinct ; `group="plan"` les rend mutuellement exclusives. Le runtime fournit le nom du groupe DOM.

```python
row.input(type="radio", group="plan", value=f"^.plan.{key}", id=key)
```

Seulement `.plan.plus` commence vrai. Basic et Team commencent nuls ; en sélectionner un l'écrit vrai et écrit le chemin précédemment sélectionné faux.

Python construit Source sur le serveur ; son homologue JavaScript le construit sur Node/Bun ou dans un Worker autonome. Les liaisons, actions et toute logique s'exécutent dans le navigateur ; les chaînes Python contenant du JavaScript ne sont pas exécutées par Python.

## Essayez et prédisez le résultat

1. Infolettre est coché, Facture papier est désactivé et Plus est sélectionné.
2. Choisissez Team : Plus devient faux, Team vrai, Basic reste vide.
3. Choisissez Basic : Basic devient vrai, Team faux, Plus reste faux.

## Modifiez-le et vérifiez-vous

Ajouter `("pro", "Pro")` à `PLANS` et inclure `plan.pro` dans la liste des clés affichées.

**Réponse:** le nouveau radio rejoint le même groupe. À la sélection, il devient vrai et l'ancienne sélection devient fausse. Aucune boucle manuelle effaçant tous les chemins radio n'est nécessaire.

## Limites et étape suivante

La valeur liée d'un radio n'est pas une énumération de chaînes. Les chemins non sélectionnés n'ont pas tous besoin d'avoir été écrits faux. Utilisez le contrat existant `group` plutôt que d'assigner manuellement un nom natif partagé.

Continuer avec [b06 · Style et visibilité](../03-presentation/01-style_and_visibility.md). Le [guide de liaison de données](https://gramlot.readthedocs.io/en/latest/docs/public/097-data-binding.html#gc-095-070) explique le contrat complet.

**Données d'exemple:** `02-checkbox_radio_data.tytx` fournit le Bag initial en Python et JavaScript. Les valeurs par défaut de l'interface initialisent l'état de l'interface utilisateur ; les liaisons gèrent les modifications ultérieures.

</details>
