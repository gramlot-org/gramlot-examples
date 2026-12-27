# Attributs du projet et aperçu HTML

**Essayez ceci:** Modifiez la valeur liée et comparez son texte, ses attributs et son aperçu HTML. L'aperçu est isolé et n'exécute pas de scripts.

Un nom apparaît dans un message de salutation et une infobulle avec un formatage différent. Vous apprenez comment les modèles et les masques réutilisent une valeur liée sans copier le texte. La section suivante **0.2.3** affiche l'aperçu HTML dans un cadre isolé séparé.

**Utilise:** La liaison de données, les modèles de pointeur explicites et les masques de texte ; données isolées `srcdoc` uniquement dans la partie ultérieure (0.2.3).

<details>
<summary>Plus de détails</summary>

**Objectif:** Réutilisez une valeur Data dans le texte et les attributs, puis distinguez le texte d'un document HTML isolé.

**Avant cette leçon:** [b01 · Pointeurs](../../02-binding/01-paths_and_updates/01-pointers.md), [b06 · Style et visibilité](../../02-binding/03-presentation/01-style_and_visibility.md), [c04 · Expressions inline](../01-logic/04-inline_expressions.md).

## Lire la page

Un modèle lit un autre attribut de son propre nœud Source **après résolution du pointeur**:

```python
pane.div("Hover to read the title", customer="^.name",
         title="^.name:Customer: {customer}")
pane.p("^.name", mask="Hello, {}")
```

`:` ouvre le modèle de pointeur. `{customer}` lit l'attribut Source actuel ; `customer` reste un attribut DOM projeté normal. Ordinaire `${customer}` est du texte littéral. `mask` formate le texte projeté ; il n'active pas HTML. La syntaxe maintenue utilise `{}`; les versions antérieures utilisaient `%s`.

La section suivante utilise `pane.iframe(srcdoc="^.html", ...)`. Le HTML fourni par Data obtient `sandbox=""`: c'est un document isolé, avec des scripts/formulaires/popups bloqués par défaut. Ordinaire `pane.p("^.html")` afficherait plutôt le balisage littéral.

## Essayez et prédisez le résultat

1. Initialement, le message de salutation est « Hello, Ada » ; survolez la carte et attendez le titre « Customer: Ada ».
2. Tapez Grace : les deux suivent la même valeur Data. Inspectez la carte : elle a à la fois le formaté `title` et la résolution `customer` attribut.
3. Effacez Name : le message de salutation devient vide ; le titre conserve son préfixe écrit.
4. Remplacez Preview HTML par `<h2>Preview two</h2><p>Only this frame changes.</p>`. Le titre apparaît à l'intérieur du cadre ; la page extérieure reste intacte. Inspectez le `sandbox` attribut de l'iframe : il est présent avec une valeur vide.

## Modifiez-le et vérifiez par vous-même

Changez le masque en `Welcome, {}` et le titre en `^.name:Guest: {customer}`. Laissez le pointeur Data inchangé.

**Réponse:** une modification de Name met à jour à la fois les deux destinations avec un formatage différent ; aucun fournisseur supplémentaire ou valeur Data formatée partagée n'est nécessaire.

Exercice d'édition invalide séparé : renommez uniquement l'emplacement du modèle en `{missing}`, puis rechargez. Attendez une erreur d'attribut Source manquant. Restaurez-le. Utilisez `:=` pour une expression avec des emplacements typés ; ordinaire `${...}` le texte n'est pas interpolé ou consommé.

## Le même exemple à travers les étapes

e02 enseignait du texte littéral ; b01 ajoutait un pointeur. L'étape 0.2.0 ajoute maintenant une présentation autour de cette même valeur sans contrôleur copiant des chaînes dans plusieurs sorties. La section 0.2.3 est explicitement ultérieure : un aperçu iframe n'est pas un remplacement pour du texte littéral sûr, et le sandbox n'implique pas une API de widget ou d'injection HTML brut.

## Limites et étape suivante

Les modèles s'appliquent aux attributs visuels, non au texte de nœud ou aux déclarations d'éléments de données. Une f-string Python statique s'exécute sur l'hôte une fois. Un masque n'interprète jamais HTML. Conservez le sandbox vide par défaut pour cet exercice ; n'ajoutez pas de permissions de script. Un srcdoc créé littéralement a un contrat différent. Les homologues JavaScript utilisent du texte de modèle entre guillemets ici, non l'interpolation de backtick JS.

Continuer avec [c17 · Échange de données](../../04-rpc/03-data_exchange.md). Le [guide de liaison de données](https://gramlot.readthedocs.io/en/latest/docs/public/097-data-binding.html#gc-095-130) fournit le contrat complet.

**Données d'exemple:** `03-attribute_projection_data.tytx` fournit le Bag initial en Python et JavaScript. Les valeurs par défaut de l'interface initialisent l'état de l'interface utilisateur ; les liaisons gèrent les modifications ultérieures.

</details>
