# Basculer les enregistrements

**Essayez ceci:** Choisissez Ada, modifiez son nom, puis sélectionnez Alan et revenez. Une carte suit le chemin de données sélectionné ; chaque enregistrement conserve ses propres valeurs.

Une carte peut afficher différents enregistrements. Modifiez son contexte Data et regardez tous ses champs basculer ensemble : vous apprenez comment une variable `datapath` évite de reconstruire la carte.

**Utilise:** Source, Data, pointeurs et liaison native. Aucun appel d'endpoint.

<details>
<summary>Plus de détails</summary>

**Objectif:** Rediriger une carte entière en modifiant son contexte Data.

**Avant cette leçon:** [b01 · Pointeurs](01-pointers.md), [b04 · Édition native](../02-editing/01-native_editing.md).

## Lisez la page

Le `filteringSelect` stocke un **chemin en tant que chaîne**, tel que `people.alan`, dans `current`. Le `datapath="^current"` de la carte suit ce choix ; tous les `.name`, `.field` et `.born` les références se résolvent dans l'enregistrement sélectionné.

```python
card = pane.article(datapath="^current", class_="card stack")
card.h2("^.name", id="name")
card.textbox(lbl="Edit the name of this record", value="^.name", id="name-field")
```

Les enregistrements sont chargés en tant que Bag imbriqué à partir de `02-variable_datapath_data.tytx`. Le `filteringSelect` utilise `default="people.ada"` pour son contexte initial.

Python construit Source sur le serveur ; son équivalent JavaScript le construit sur Node/Bun ou dans un Worker autonome. Les liaisons, les actions et toute logique s'exécutent dans le navigateur ; les chaînes Python contenant du JavaScript ne sont pas exécutées par Python.

## Essayez et prédisez le résultat

1. Commencez par Ada Lovelace, Mathématiques, 1815.
2. Choisissez Alan, modifiez son nom en « A. M. Turing » et quittez le champ.
3. Choisissez Grace, puis Alan à nouveau : son nom modifié persiste ; l'enregistrement de Grace est inchangé.

## Modifiez-le et vérifiez-vous

Ajoutez une personne sous `people` dans le fichier Data avec `name`, `field` et `born`. Ajoutez le chemin correspondant et la légende à `values`, rechargez et choisissez-les.

**Réponse:** le sélecteur écrit le nouveau chemin dans `current` et la même carte affiche le nouvel enregistrement. Aucun gestionnaire distinct n'est nécessaire pour les trois affichages ou le champ d'édition.

## Le même exemple sur les différentes étapes

Comparé au contexte fixe de b01, une variable `datapath` redirige les mêmes déclarations ensemble. Dans la leçon c13 ultérieure 0.2.16, cette même technique sélectionne un produit tandis que les règles distantes dépendent uniquement de sa catégorie.

## Limites et prochaine étape

La valeur sélectionnée doit être un chemin Data, pas un objet enregistrement. Le rechargement reconstruit les enregistrements initiaux ; les modifications locales ne sont pas persistantes. Les contextes vides/nuls sont un cas de référence avancé, pas un nouvel éditeur d'enregistrement.

Continuez avec [b03 · Setters et valeurs par défaut](03-setters_and_defaults.md). Le [guide de liaison de données](https://gramlot.readthedocs.io/en/latest/docs/public/097-data-binding.html#gc-095-040) explique le contrat complet.

**Données d'exemple:** `02-variable_datapath_data.tytx` fournit le Bag initial en Python et JavaScript. Les valeurs par défaut de l'interface initialisent l'état de l'interface utilisateur ; les liaisons gèrent les modifications ultérieures.

</details>
