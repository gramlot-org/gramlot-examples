# Calculer une valeur avec dataFormula

**Essayez:** Modifiez le prix ou la quantité et suivez les résultats calculés. Modifier uniquement la TVA ne recalcule pas Gross : son pointeur = est lu à la prochaine modification du total.

Une formule calcule un résultat à partir des champs. Vous apprenez quelles entrées déclenchent un calcul et lesquelles sont en lecture seule lors de son exécution : `^` suit les modifications, tandis que `=` fournit la valeur actuelle.

**Utilise:** La liaison de données et les formules.

<details>
<summary>Plus de détails</summary>

**Objectif:** Séparer les dépendances de calcul des valeurs lues en lecture seule à l'exécution.

**Avant cette leçon:** [b01 · Pointeurs](../../02-binding/01-paths_and_updates/01-pointers.md), [b03 · Définisseurs et valeurs par défaut](../../02-binding/01-paths_and_updates/03-setters_and_defaults.md), [b04 · Édition native](../../02-binding/02-editing/01-native_editing.md).

## Lire la page

Le premier `dataFormula` calcule prix × quantité dans `.total`; gross dépend du total mais seulement **lit** TVA. La formule pour size utilise `_if`/`_else`. `_init=True` s'évalue après l'installation initiale de Data et les valeurs par défaut.

```python
pane.dataFormula(".total", "price * quantity", price="^.price", quantity="^.quantity", _init=True)
```

Une formule retourne son résultat ; le fournisseur l'écrit. L'expression JavaScript s'exécute dans le navigateur, même à l'intérieur d'une chaîne Python. Le chemin de résultat est nu, pas `^.total`.

Python construit Source sur le serveur ; son équivalent JavaScript le construit sur Node/Bun ou dans un Worker autonome. Les liaisons, les actions et toute logique s'exécutent dans le navigateur ; les chaînes Python contenant du JavaScript ne sont pas exécutées par Python.

## Essayez et prédisez le résultat

1. Initialement prix 12,5 × quantité 4 donne total 50, gross 60 et « petite commande ».
2. Changez TVA de 0,2 à 0,1 : gross reste 60.
3. Changez la quantité à 8 : le total devient 100 et gross 110 ; size reste « petite commande » car la condition est **supérieur à** 100.

## Modifiez-le et vérifiez

Changez `vat="=.vat"` en `vat="^.vat"`, rechargez et modifiez uniquement TVA à 0,1.

**Réponse:** gross devient maintenant 55 immédiatement. TVA est devenue un déclencheur. Le corps de la formule est inchangé ; une déclaration change le suivi des dépendances.

## Le même exemple à travers les étapes

Plus tôt e05 a calculé les totaux une fois lors de la construction de Source. En 0.2.0, `dataFormula` déclare ce qui doit être recalculé et quels chemins le déclenchent. Comparé à un contrôleur qui appelle explicitement `this.SET('.total', price * quantity)`, le corps de la formule retourne seulement `price * quantity`; la déclaration de destination possède l'écriture. Ce sont deux formes dans la même version, pas une version ultérieure fabriquée.

## Limites et prochaine étape

Une formule est pour une valeur dérivée ; utilisez un contrôleur pour les effets. La TVA ici est une fraction (0,2), tandis que c09 ultérieurement utilise un pourcentage (22) ; ne copiez pas le nombre inchangé.

Continuer avec [c02 · Contrôleur](02-controller.md). Voir aussi [le guide de liaison de données](https://gramlot.readthedocs.io/en/latest/docs/public/097-data-binding.html#gc-095-055) explique le contrat complet.

**Données d'exemple:** `01-formula_data.tytx` fournit le Bag initial en Python et JavaScript. Les valeurs par défaut de l'interface initialisent l'état de l'interface utilisateur ; les liaisons gèrent les modifications ultérieures.

</details>
