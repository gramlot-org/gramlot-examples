# Organiser le comportement dans une classe Logic

**Essayez ceci:** Modifiez le prix et comparez le résultat remisé et le compteur de changements. La page déclare les champs ; deux méthodes Logic nommées fournissent le comportement.

Ouvrir **Code → Logic** pour voir comment la page enregistre les deux méthodes sur le `logic` proxy. La formule de prix et le compteur de changements utilisent la même liaison de prix.

<details>
<summary>Plus de détails</summary>

**Objectif:** Réutiliser le comportement du navigateur en nommant une méthode Logic.

**Avant cette leçon:** [c01 · Formula](01-formula.md), [c02 · Controller](02-controller.md).

## Lire la page

La Page Python déclare `func="finalPrice"`; `03-named_logic_aux.js` enregistre les méthodes du navigateur sur le `logic` proxy pour les trois langages. Une méthode formula prend des paramètres résolus et retourne une valeur. Une méthode controller reçoit `(node, kwargs)` et écrit Data avec `node.SET`.

```python
pane.dataFormula(".final", func="finalPrice", price="^.price", threshold=100, _init=True)
```

`finalPrice` applique 10 % de réduction à/au-dessus du seuil. Le compteur conserve `this.changes` sur le proxy du navigateur et publie le compte et la raison via `node.SET`.

Python construit Source sur le serveur ; son équivalent JavaScript le construit sur Node/Bun ou dans un Worker autonome. Les liaisons, actions et toute Logic s'exécutent dans le navigateur ; les chaînes Python contenant du JavaScript ne sont pas exécutées par Python. Lisez l'onglet **logic.js** de la galerie (la classe Logic de `03-named_logic.js`) à côté de la source Python.

## Essayez et prédisez le résultat

1. Un prix initial de 80 produit un résultat final de 80 ; le contrôleur de changement n'a pas encore compté une modification.
2. Remplacez Price par 120 : le résultat final devient 108. Le compteur de changements avance pour chaque modification d'entrée émise ; `_reason` explique le déclencheur.

## Modifiez-le et vérifiez

Ajoutez une deuxième formule utilisant `func="finalPrice"`, un autre chemin de résultat `.other_final`et `threshold=200`; ajoutez un paragraphe lié à `.other_final`.

**Réponse:** à un prix de 120, la formule d'origine donne 108 et la seconde donne 120. La même méthode est réutilisée ; seules les déclarations et le seuil diffèrent.

## Exercice de ressource

Créer `03-named_logic.css` à côté de la page et ajouter `#final { font-weight: bold; }`. Rechargez et inspectez la requête de feuille de style. Le prix final apparaît en gras car le serveur charge la feuille de style complémentaire correspondante. Supprimez le style temporaire après l'exercice.

## Limites et étape suivante

Une Logic nommée fonctionne sans compilation en ligne à l'exécution. Une méthode root `func` ne devient pas un `connect_on` group nommé : les noms d'événements pointillés nécessitent un groupe de ressources indisponible dans la galerie FileServer commune. Les importations réservées au serveur ne peuvent pas être placées dans un module que le navigateur importe pour Logic.

Continuez avec [c04 · Inline expressions](04-inline_expressions.md). Le [guide de liaison de données](https://gramlot.readthedocs.io/en/latest/docs/public/097-data-binding.html#gc-095-060) explique le contrat complet.

**Données d'exemple:** `03-named_logic_data.tytx` fournit le Bag initial en Python et JavaScript. Les valeurs par défaut de l'interface initialisent l'état de l'interface utilisateur ; les liaisons gèrent les modifications ultérieures.

</details>
