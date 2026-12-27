# Variables CSS de thème

Utilisez la recherche de la barre d'outils pour filtrer par chemin ou valeur de variable. Développez un groupe correspondant pour voir le nom complet de la propriété CSS et la valeur calculée à la racine de la page. Modifier le thème de la Galerie ou le schéma de couleurs met à jour les valeurs tout en conservant les groupes développés.

**Déclarations ciblées** répertorie les propriétés sans valeur calculée à la racine de la page. Ses branches identifient la feuille de styles, les règles CSS englobantes et le sélecteur. La valeur dans cette branche est la déclaration CSS.

Le catalogue de variables fournit les chemins de groupe. Le manifeste de métadonnées compagnon fournit les légendes, icônes et couleurs de légende. Par exemple, la branche avec l'identifiant `Material` s'affiche comme **Material Design**. Développer **Système → Couleurs système → Primaire** pour voir une légende colorée par le thème actuel.

Double-cliquez sur une **Valeur** cellule, ou concentrez-vous dessus et appuyez sur **F2**. Le type de manifeste sélectionne un sélecteur de couleur pour les couleurs hexadécimales à six chiffres, un curseur pour l'opacité numérique, une liste pour les choix déclarés, des suggestions d'unités pour les mesures simples et un champ de texte pour les expressions CSS. Appuyez sur Entrée pour confirmer une modification de texte. L'aperçu met à jour la racine de la page ou la déclaration ciblée individuelle. Rechargez pour restaurer les valeurs d'origine du thème.

La page utilise le standard `cssVariableEditor` de **Gramlot → systools**. Omettez `variables` pour tout le thème, passez `variables=["--gramlot-border-width"]` pour juste la largeur de bordure, ou liez `variables="^.names"` à une liste. Une liste vide n'affiche aucune ligne.
