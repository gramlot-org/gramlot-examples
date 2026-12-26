# Comportement de démarrage et de suppression de page

**Essayez ceci:** Comparez la trace de démarrage, figez la branche et supprimez-la. Observez quelles mises à jour attendent le dégel et quel nettoyage s'exécute lors de la suppression.

Démarrez et arrêtez une branche, puis supprimez-la. Vous apprenez quand ses actions de cycle de vie s'exécutent et quel travail se termine avec cette branche.

**Utilise:** Source, Data, contrôleurs et cycle de vie (0.2.0) ; disposition du module à partir de 0.2.5.

<details>
<summary>Plus de détails</summary>

**Objectif:** Prédire quand une branche démarre et quel travail se termine lors de sa suppression.

**Avant cette leçon:** [c03 · Logique nommée](../01-logic/03-named_logic.md), [c06 · Contrôleur de bouton](../02-actions/01-button_controller.md), [b08 · Gel](../../02-binding/01-paths_and_updates/04-freeze.md).

## Lire la page

La même branche contient trois contrôleurs nommés. Chacun désigne un crochet différent :

```python
observed.dataController(func="record", stage="init", _init=True)
observed.dataController(func="record", stage="built", _onBuilt=True)
observed.dataController(func="record", stage="start", _onStart=True)
```

L'exemple compagnon fournit la trace initiale et le décompte de ticks avant ces crochets. `_init` installe le comportement initial, `_onBuilt` suit la première compilation réussie, et `_onStart` suit la disponibilité. Un contrôleur de minuterie séparé utilise `_timing=1` (secondes). Les délais de crochet, s'ils sont numériques, sont en millisecondes. La trace et le décompte de ticks sont des Data ordinaires, affichés en dehors de la branche supprimable.

Inspect trouve la branche par son `nodeId` avec `gramlot.src.builder.nodeById('observed')`, qui lève une exception une fois la branche supprimée, puis utilise `gramlot.dom.getDomNode(sourceNode)` et `getBaseSourceNode(domNode)` pour la recherche d'identité en lecture seule. Elle ne modifie pas le DOM. `nodeId` localise Source ; le HTML séparé `id` localise l'élément rendu.

## Essayez et prédisez le résultat

1. Ouvrez la page : la trace Hook devient `init → built → start`. Data ticks commence à 1 car la minuterie a aussi `_onStart=True`.
2. Appuyez sur Inspect : attendez-vous à `Source → DOM → same Source`.
3. Figez ; attendez deux secondes. Data ticks et le nombre déjà construit à l'intérieur de la branche continuent d'augmenter. Le gel reporte la projection structurelle Source, non les mises à jour du texte lié existant.
4. Dégel : les trois crochets ne sont pas ajoutés à nouveau. Comparez b08, où les suppressions structurelles en attente apparaissent au dégel.
5. Supprimez la branche et attendez deux secondes : son DOM disparaît, la trace hook reste inchangée et les ticks s'arrêtent. L'annulation du minuteur est observée depuis le compteur arrêté ; la page n'invente pas de crochet d'élimination. Inspect signale maintenant `Source branch absent`. Rechargez pour restaurer la branche d'origine.

## Modifiez-la et vérifiez-vous

Modifiez `_timing=1` à 2 dans la déclaration du minuteur Python (ou `_timing: 2` en JS), puis rechargez.

**Réponse:** le démarrage initial ajoute toujours un tick ; les ticks suivants sont espacés d'environ deux secondes. Ne modifiez pas `_onStart` à 2 en attendant des secondes : son délai numérique utilise des millisecondes.

Avancé : figez, puis supprimez la branche avant de décongeler. Les ticks de Data s'arrêtent bien que le DOM congelé reste visible. L'inspecteur signale que Source est absent. Les boutons ne trouvent plus cette branche Source supprimée, donc rechargez pour réinitialiser cet essai. Utilisez le nombre de Data comme preuve du nettoyage, pas si les anciens pixels sont toujours visibles.

## Le même exemple à travers les étapes

b08 a introduit une branche visuelle figée. Cette leçon la revisit avec des observations de cycle de vie explicites. `_timing` possède la programmation et l'annulation répétées du contrôleur, comme dans e13 : aucun handle de minuterie de page ou `clearInterval` n'est nécessaire. La recherche Source/DOM est diagnostique ; elle n'introduit pas un autre système d'état.

## Limites et prochaine étape

Freeze diffère la projection structurelle et les travaux d'insertion/reconstruction ; les nœuds existants suivent toujours Data. Supprimer une branche est différent de la masquer. Cette page utilise Logic nommée ; aucun hook de cycle de vie ou implémentation de minuterie n'est inventé. L'élimination complète de la page termine également ses fournisseurs. Le démarrage tardif et l'insertion en état figé sont des cas de contrat avancés, pas des étapes supplémentaires nécessaires pour la trace basique.

Continuer avec [c16 · Projection d'attributs](03-attribute_projection.md). Voir aussi [guide de liaison de données](https://gramlot.readthedocs.io/en/latest/docs/public/097-data-binding.html#gc-095-080) fournit le contrat complet.

**Données d'exemple:** `02-lifecycle_data.tytx` fournit le Bag initial en Python et JavaScript. Les valeurs par défaut d'interface initialisent l'état de l'interface utilisateur ; les liaisons gèrent les modifications ultérieures.

</details>
