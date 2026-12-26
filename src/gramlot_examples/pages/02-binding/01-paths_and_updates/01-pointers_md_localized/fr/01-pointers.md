# Chemins de liaison

**Essayez:** Comparez la même valeur via un chemin absolu, un chemin relatif et une ancre. Modifiez un champ et observez uniquement les vues liées à ce chemin qui changent.

Les champs et le texte partagent les mêmes valeurs. Modifiez un champ et voyez quel texte le suit. Vous apprenez la différence entre `^` (continuer à suivre) et `=` (lire sans s'abonner), et comment un chemin Data localise une valeur.

**Utilise:** Source, Data, pointeurs et liaison native. Aucun appel d'endpoint.

<details>
<summary>Plus de détails</summary>

**Objectif:** Résolvez les chemins Data et prédisez quel texte suit une modification.

**Avant cette leçon:** [e01 · Hello World](../../00-html_svg/01-html_basics/01-hello_world.md), [e06 · Formulaires](../../00-html_svg/02-native_controls/01-forms.md).

## Lisez la page

`^` lit et s'abonne ; `=` lit sans s'abonner. `datapath="settings"` rend `.caption` relatif à `settings`. Le même `_data.tytx` compagnon initialise les données d'exemple avant le premier affichage.

```python
settings.textbox(lbl="Caption", value="^.caption", id="caption-field")
settings.p("=.caption", id="first-caption")
```

Le titre utilise absolu `^settings.caption`. `#settings.caption` utilise le contexte du nœud Source avec `nodeId="settings"`; `#FORM.name` utilise le contexte de formulaire le plus proche. `.name?role` lit une Data **attribut**, pas un attribut DOM.

Python construit Source sur le serveur ; son équivalent JavaScript le construit sur Node/Bun ou dans un Worker autonome. Les liaisons, actions et toute Logique s'exécutent dans le navigateur ; les chaînes Python contenant du JavaScript ne sont pas exécutées par Python.

## Essayez et prédisez le résultat

1. Initialement attendez « Pointeurs », Ada Lovelace et Mathématicienne.
2. Tapez « Ma légende » et **quittez le champ**: le titre et la référence symbolique changent, mais le `=` paragraphe dit toujours « Pointeurs ».
3. Changez le rôle en Écrivain et quittez le champ : l'affichage du rôle change ; le nom de la personne ne change pas.

## Changez-le et vérifiez-vous

Changez uniquement le paragraphe de `"=.caption"` à `"^.caption"` et rechargez ; modifiez à nouveau la légende.

**Réponse:** maintenant il suit aussi. Le changement d'un caractère ajoute un abonnement, pas un autre gestionnaire d'événements. Un `=` argument d'un contrôleur est différent : il est lu à chaque exécution du contrôleur, sans déclencher cette exécution.

## Le même exemple à travers les étapes

Plus tôt, e01 rendait un titre littéral. Ici la déclaration est `pane.h1("^settings.caption")` plus les données initialisées. À la modification, aucune recherche Source créée par l'auteur /`setValue` n'est nécessaire : le pointeur fournit cette connexion. L'état initial et le comportement à l'exécution sont maintenant séparés.

## Avancé : le même nom d'origines différentes (0.2.0)

La section ajoutée définit un `_anchor` dans le contexte Data `contexts`, puis un élément enfant dans `.child`. Comparez les trois paragraphes. Le chemin local `.name` donne Inner et `#ANCHOR.name` donne Outer. Le chemin `^.#parent.name` part du contexte Data local résolu `contexts.child`, remonte d’un niveau et donne Outer. Ici, `#parent` est un segment de chemin Data. Il ne désigne pas un nœud Source. La déclaration utilisée ici diffère de `^#parent.name`.

Dans `01-pointers_data.tytx`, remplacez la valeur de `contexts.name` par Outside et rechargez la page. **Résultat :** les paragraphes qui utilisent l’ancre et le chemin parent changent. La valeur locale reste Inner. Modifiez ensuite `contexts.child.name`. Seul le paragraphe local change. Le `nodeId`, l’attribut HTML `id` et le contexte Data sont trois identifiants distincts.

## Limites et suite

Les champs utilisent l’événement `change`. Ils ne mettent pas les données à jour à chaque frappe. N’ajoutez pas le chemin Source `main` devant les chemins Data. La section avancée distingue `#ANCHOR` du segment de chemin Data `.#parent`. N’utilisez pas `#parent` comme identifiant de nœud Source.

Poursuivez avec [b02 · Chemin de données variable](02-variable_datapath.md). Le [guide des liaisons de données](https://gramlot.readthedocs.io/en/latest/docs/public/097-data-binding.html#gc-095-040) décrit toutes les règles.

**Données d’exemple :** `01-pointers_data.tytx` fournit la Bag initiale en Python et en JavaScript. Les valeurs par défaut initialisent l’interface. Les liaisons prennent ensuite en charge les modifications.

</details>
