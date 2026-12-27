# Valeurs par défaut et setters

**Essayez:** Comparez les valeurs initialisées ci-dessous. Les valeurs par défaut remplissent les valeurs manquantes ; dataSetter écrit explicitement puis est supprimé de Source. Cette leçon démontre délibérément cette distinction.

Les champs commencent avec les valeurs fournies par les setters et les valeurs par défaut. Vous apprenez quand ces valeurs sont appliquées et pourquoi un zéro existant diffère d'une valeur manquante.

**Utilisations:** Source, Data, pointeurs et liaison native. Aucun appel de point de terminaison.

<details>
<summary>Plus de détails</summary>

**Objectif:** Prédire l'ordre d'initialisation et distinguer une valeur absente d'un zéro.

**Avant cette leçon:** [b01 · Pointeurs](01-pointers.md).

## Lire la page

Les setters s'exécutent avant le premier rendu, les parents avant les descendants dans l'ordre Source. Le `.customer` setter ultérieur l'emporte, donc l'affichage initial est Grace Hopper. Le dictionnaire d'expédition imbriqué fournit Londres.

```python
form.numberTextBox(lbl="Quantity (default 1)", value="^.quantity", default=1, id="quantity")
form.textbox(lbl="Note (default_value wins over default)", value="^.note", default_value="No note", default="Never used", id="note")
```

`default_value` l'emporte sur `default`; les valeurs par défaut remplissent les chemins null/manquants, pas `0`, `False` ou `""`. `attr_currency="EUR"` définit les métadonnées sur le nœud Data de prix ; `^.price?currency` les lit.

Python construit Source sur le serveur ; son homologue JavaScript le construit sur Node/Bun ou dans un Worker autonome. Les liaisons, actions et toute logique s'exécutent dans le navigateur ; les chaînes Python contenant du JavaScript ne sont pas exécutées par Python.

## Essayez et prédisez le résultat

1. Avant d'éditer, prédisez Customer = Grace Hopper, Quantity = 1, Note = No note, Price = 12.5, Currency = EUR et City = London.
2. Trouvez le setter ultérieur sous le formulaire : la position visuelle ne retarde pas l'initialisation.

## Changez-le et vérifiez-vous

Supprimez uniquement le `.customer` setter ultérieur et ajoutez `pane.dataSetter(".quantity", 0)`.

**Réponse:** après rechargement, Customer est Ada Lovelace et Quantity est 0. Le setter client antérieur l'emporte maintenant ; la valeur par défaut de quantité ne peut pas écraser un vrai zéro.

## Limites et prochaine étape

Ce sont des valeurs par défaut au moment de la construction, pas des valeurs par défaut d'enregistrement/nouvel enregistrement ou de remplissage automatique chaque fois qu'un utilisateur efface un contrôle. Les chemins de destination sont des chemins Data nus, pas `^` des pointeurs ou des `?attr` destinations.

Continuez avec [b04 · Édition native](../02-editing/01-native_editing.md). Le [guide de liaison de données](https://gramlot.readthedocs.io/en/latest/docs/public/097-data-binding.html#gc-095-045) explique le contrat complet.

</details>
