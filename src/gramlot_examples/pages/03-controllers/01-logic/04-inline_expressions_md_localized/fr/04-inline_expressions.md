# Utilisez des expressions inline courtes

**Essayez ceci:** Modifiez le nom et le score. Les expressions courtes mettent à jour directement le message de salutation et le message réussi/échoué à partir des autres attributs de leur nœud.

Les petites expressions calculent ce qu'un élément affiche directement à partir de ses entrées. Vous apprenez à formater un résultat local sans ajouter un autre champ Data calculé.

**Utilise:** La liaison de données et les expressions inline.

<details>
<summary>Plus de détails</summary>

**Objectif:** Calculer une valeur d'affichage locale sans stocker un autre champ Data dérivé.

**Avant cette leçon:** [c01 · Formule](01-formula.md), [c03 · Logique nommée](03-named_logic.md).

## Lisez la page

`==` démarre une expression navigateur. Ses noms proviennent d'autres attributs du même nœud Source : `first="^.first"`, `last="^.last"`, ou `score="^.score"`.

```python
result.h2("==first + ' ' + last", first="^.first", last="^.last", id="full-name")
```

Le verdict utilise le score pour le texte, la classe et le titre ; la barre SVG utilise le score × 3 pour la largeur. Le bouton `action` définit `.started` après `disabled` devient faux.

Python construit Source sur le serveur ; son équivalent JavaScript le construit sur Node/Bun ou dans un Worker autonome. Les liaisons, les actions et toute Logique s'exécutent dans le navigateur ; les chaînes Python contenant du JavaScript ne sont pas exécutées par Python.

## Essayez et prédisez le résultat

1. Attendez Ada Lovelace, score 40, « Pas encore », largeur de barre 120 et Démarrer désactivé.
2. Déplacez le score à 60 : le verdict devient Réussi et la largeur devient 180.
3. Acceptez les règles, puis Démarrer : le texte Démarré apparaît.

## Modifiez-le et vérifiez-vous

Prédisez le résultat exactement au score 50, puis essayez.

**Réponse:** Réussi et largeur 150, car la condition utilise `>= 50`. Le changer en `> 50` change cette limite, non le mécanisme de liaison.

## Le même exemple à travers les étapes

Pour une valeur utilisée par un seul affichage, comparez une `.full_name` formule dataFormula plus un `^.full_name` titre avec le titre `==` ci-dessus : il supprime la destination et le fournisseur supplémentaires. Les deux sont des choix 0.2.0. Conservez une formule nommée/partagée quand le résultat est nécessaire ailleurs ; moins de lignes n'est pas le seul critère.

## Limites et prochaine étape

Les expressions/scripts inline requièrent le profil CSP autorisé et ne sont pas du code chargé à partir de Data. N'enseignez pas les macros SET obsolètes. Une expression ne peut pas utiliser un autre `==` attribut comme dépendance calculée ; utilisez une formule Data quand plusieurs nœuds ont besoin d'un résultat.

Pour les modèles d'attribut, comparez [c16 · Projection d'attribut](../03-events/03-attribute_projection.md): l'emplacement `{name}` après l' `:` d'un pointeur lit un attribut frère déclaré, et le texte ordinaire `${name}` reste littéral. Aucun ne permet de chaînes d' `==` attributs.

Continuez avec [c05 · Méthodes de nœud](05-node_methods.md). Voir aussi [guide de liaison de données](https://gramlot.readthedocs.io/en/latest/docs/public/097-data-binding.html#gc-095-065) explique le contrat complet.

**Données d'exemple:** `04-inline_expressions_data.tytx` fournit le Bag initial en Python et JavaScript. Les valeurs par défaut d'interface initialisent l'état de l'interface utilisateur ; les liaisons gèrent les modifications ultérieures.

</details>
