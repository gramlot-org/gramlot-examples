# Choix hiérarchiques

Ouvrir **Documents** et vérifier la branche des documents sans l'étendre. En Python et JavaScript, `eagerCheck` charge les enfants de **catalog** immédiatement. Les chemins sélectionnés affichent `documents.catalog.guide` et `documents.catalog.reference` tandis que la branche reste fermée. Étendez la branche pour inspecter les deux vérifications. **Effacer** supprime la sélection modifiable. Les éléments fixes et bloqués conservent leurs états d'origine.

Le Data Bag initial contient les deux éléments désactivés et leurs attributs coché. Une branche distante fournit les enfants du catalogue. Le même widget checkBoxText effectue le rendu de l'arborescence, applique les états désactivés et écrit les chemins sélectionnés dans Data. Échap ferme sa fenêtre contextuelle.

Une hiérarchie peut également utiliser des codes de nœud uniques comme identifiants. Les attributs code et caption permettent aux noms affichés de changer tandis que les sélections conservent leur identité stockée.
