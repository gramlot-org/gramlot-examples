# Modifier les Data partagées avec des champs natifs

**Essayez:** Modifiez un champ, puis quittez-le. Comparez les Data acceptées ci-dessous ; activez l'édition en direct pour voir les mises à jour pendant la saisie.

Un formulaire affiche les Data écrites par chaque contrôle. Basculez **en direct** activé et désactivé : vous apprenez quand la saisie met à jour Data et si chaque contrôle écrit du texte, un nombre ou une liste.

**Utilise:** Source, Data, pointeurs et liaison native. Aucun appel de point de terminaison.

<details>
<summary>Plus de détails</summary>

**Objectif:** Observer quand un contrôle écrit Data et quel type il écrit.

**Avant cette leçon:** [e06 · Formulaires](../../00-html_svg/02-native_controls/01-forms.md), [b01 · Pointeurs](../01-paths_and_updates/01-pointers.md).

## Lire la page

Text et textarea écrivent des chaînes ; number/range écrivent des nombres ou null pour une valeur vide ; les dates conservent leur représentation sous forme de chaîne. La sélection unique écrit une valeur, la sélection multiple une liste. La case à cocher contrôle `live` pour les autres champs.

```python
form.input(type=kind, value=f"^.{key}", live="^.live", id=key)
```

Les valeurs de droite lisent les mêmes chemins. Il n'y a aucun gestionnaire d'extraction d'entrée d'application.

Python construit Source sur le serveur ; son homologue JavaScript le construit sur Node/Bun ou dans un Worker autonome. Les liaisons, les actions et toute logique s'exécutent dans le navigateur ; les chaînes Python contenant du JavaScript ne sont pas exécutées par Python.

## Essayez et prédisez le résultat

1. Avec live non coché, tapez dans Text sans le quitter : l'affichage Data reste « Modifiez-moi ». Quittez le champ : il se met à jour.
2. Cochez live et tapez à nouveau : l'affichage suit chaque événement d'entrée.
3. Choisissez la taille L et modifiez Topics : Data stocke une valeur et une liste respectivement.

## Modifiez-le et vérifiez-vous

Effacez Number tandis que live est activé, puis entrez 7.

**Réponse:** le contrôle vide écrit null (son affichage est vide), puis 7 numérique. Il n'écrit pas les chaînes `"null"` ou `"7"`. Une date est toujours une chaîne de date ; la modification n'en fait pas un datetime Python.

## Le même exemple dans les différentes étapes

En e06 le navigateur modifie uniquement les valeurs de contrôle natif. Ici `value="^.text"` plus le compagnon Data d'exemple remplace la valeur littérale et connecte l'édition à l'état de l'application. L'affichage mis en miroir ne nécessite qu'un autre pointeur ; aucune routine de copie par contrôle n'est introduite.

## Limites et étape suivante

Utilisez `change`/ quitter le champ pour l'essai non direct ; ne vous fiez pas à la touche Entrée ayant un comportement identique dans chaque contrôle natif. La validation du navigateur et la présentation du sélecteur varient.

Continuer avec [b05 · Case à cocher et bouton radio](02-checkbox_radio.md). Le [guide de liaison des données](https://gramlot.readthedocs.io/en/latest/docs/public/097-data-binding.html#gc-095-070) explique le contrat complet.

**Exemple de données:** `01-native_editing_data.tytx` fournit le Bag initial en Python et JavaScript. Les valeurs par défaut de l'interface initialisent l'état de l'interface utilisateur ; les liaisons gèrent les modifications ultérieures.

</details>
