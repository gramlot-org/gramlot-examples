# Icônes d'arborescence et légendes calculées

**Essayez ceci:** Développez Documents dans les deux arbres et basculez la légende enrichie. Les deux lisent le même Bag ; les rappels nommés choisissent des étiquettes et des icônes différentes.

Comparez le texte calculé, les étiquettes HTML structurées et les icônes choisies par les méthodes Logic nommées.

## Essayez

Les rappels sont des méthodes Logic nommées synchrones appelées en tant que `method(sourceNode, {item, path, opened, selected})`. `getLabel` remplace le calcul des étiquettes ; sinon `labelAttribute` précède `labelCb`. Les rappels d'étiquette retournent exactement `{text: string}` ou `{html: string}`. Le HTML est assaini avec DOMPurify ; les scripts, les gestionnaires d'événements et les contrôles de formulaire intégrés sont supprimés. Les attributs d'étiquette simples et les valeurs scalaires sont toujours du texte. `getLabelClass` remplace le calcul de classe par défaut ; les classes sélectionnées sont toujours ajoutées. `getIconClass` retourne les classes CSS ; une chaîne vide masque l'icône. Aucune évaluation de chaîne de rappel ou sentinelle HTML n'est prise en charge. Basculez les Documents enrichis pour voir une mise à jour d'attribut Bag dans les deux arbres. Ces exemples n'implémentent pas les badges, les actions de ligne ou le glisser-déposer.

**Exemple de données:** `03-callbacks_and_icons_data.tytx` fournit le Bag initial en Python et JavaScript. Les valeurs par défaut de l'interface initialisent l'état de l'interface utilisateur ; les liaisons gèrent les modifications ultérieures.
