# Personnaliser les libellés d'arborescence et les styles de lignes

**Essayez:** Sélectionnez Notes et renommez-la. Le titre change tandis que sa clé de nœud et son chemin sélectionné restent stables.

Styliser les titres et les lignes à partir des métadonnées Bag, avec des états séparés ouverts, fermés et sélectionnés.

## Essayez

`labelAttribute="caption"` utilise un attribut de nœud ; un attribut absent revient au libellé du nœud. Les titres vides restent vides. Les classes de titre par défaut utilisent `labelClassOpened` ou `labelClassClosed` s'il y a du contenu, sinon `labelClass`. `selectedLabelClass` est ajouté lors de la sélection. `node_class` stylise le conteneur de nœud. Les classes sont exposées comme des parties CSS, par exemple `.styled-tree::part(caption-open)`. Ouvrez Documents, sélectionnez Meeting notes et renommez-la. Le chemin sélectionné reste `documents.notes`.

**Données exemple:** `02-labels_and_classes_data.tytx` fournit le Bag initial en Python et JavaScript. Les valeurs par défaut d'interface initialisent l'état de l'interface utilisateur ; les liaisons gèrent les modifications ultérieures.
