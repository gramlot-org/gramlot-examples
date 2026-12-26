# Éditeur visuel

## Essayer

Ouvrir **Exemples → Outils → Éditeur visuel**. Ceci est un outil pleine page.

1. Ouvrir **Catalogue**, sélectionner **Gramlot**, rechercher `tabContainer`, et le faire glisser sur `pageRoot` dans Source.
   La barre d'outils recherche une racine à la fois. Sélectionnez **HTML** ou **SVG** pour réutiliser la
   requête ici. Pour dessiner un cercle, faites glisser `svg` sur `pageRoot` et `circle` sur ce nœud SVG.
2. Déposer `formlet` sur le nouveau conteneur. Entrez le titre d'onglet requis et choisissez **Insérer**.
3. Sélectionnez le formulaire. Dans **Propriétés → Conteneur**, modifiez son titre ou pageName.
   Les autres onglets de propriété couvrent les styles, le comportement et la validation. Les modifications mettent à jour Source.
4. Ajoutez un champ de texte. Cliquez dessus dans l'aperçu pour le sélectionner et tapez normalement ;
   les boutons de commande et les liens sont sélectionnés sans exécuter leur action.
5. Détachez une région de barre latérale à l'aide de son icône ; fermez sa fenêtre flottante pour l'ancrer à nouveau.
   Source, Data, les bindings et les instances d'entrée restent les mêmes.
6. Téléchargez ou copiez Source, choisissez Nouveau, puis ouvrez l'enregistrement `.grmlt`.
   Les fichiers invalides conservent la conception actuelle intacte.

L'arborescence Source inspecte pageRoot ; l'arborescence Data inspecte les données réelles de la page, à l'exclusion de celles réservées `__editor` état. Les deux disposent de la recherche native de l'arborescence. Un `data_root` / `dataRoot` non vide limite l'éditeur à un Bag Data particulier.

## Lisez le code

Python et JavaScript composent chacun `VisualEditor` dans une méthode principale et exposent
`SourceImport` via le contrat de téléchargement partagé. L'environnement fournit les collections. Le comportement réutilisable est `VisualEditorLogic`, et non du code de page dupliqué. Les métadonnées de widget et de parent fournissent les formulaires de propriétés. Seuls les paramètres d'insertion requis demandent une confirmation avant la création ; les paramètres optionnels restent modifiables après.

Télécharger et copier Source contiennent le même `.grmlt` document : le bloc Source pageRoot, puis le bloc Data de page lorsque Data n'est pas vide. Ils excluent l'état UI, les collections, la logique nommée et `__editor`. Nouveau efface le document modifié et ses données tout en conservant les contrôles de l'éditeur. Ouvrir accepte un `.grmlt` fichier jusqu'à 5 Mio et remplace Source et les données de page. Ouvrez uniquement Source approuvé car son comportement peut s'exécuter.

## Code et chat optionnels

Un hôte peut configurer un document Python ou JavaScript et attacher le panneau Code. Les modifications restent en brouillon jusqu'à une sauvegarde explicite. Les vérifications de révision et de syntaxe protègent contre l'écrasement d'un fichier modifié. L'aperçu exécute la Page.main sauvegardée ; il n'installe pas les points de terminaison cibles ni la Logic compagnon. La galerie ordinaire n'a pas de fichier configuré et n'active pas l'édition à distance.

Le lanceur de chat Python optionnel compose le même éditeur avec ChatPane. La configuration du fournisseur est fournie séparément ; le chat modifie le brouillon, ne sauvegarde jamais implicitement.

## Limites

Le déplacement d'une branche Source reconstruit ce contrôle déplacé ; le détachement d'un panneau ne déplace que son DOM. La racine ne peut pas se déplacer, les cycles et les destinations incompatibles sont rejetés. Les nœuds soutenus par un résolveur ne peuvent pas être déplacés. Annuler/refaire et la réorganisation des frères et sœurs ne sont pas implémentés. Les éditeurs de propriété scalaire/énumération ne couvrent pas tous les types objet/rappel. Les valeurs non supportées sont conservées, non silencieusement converties. Les attributs HTML sans métadonnées exposent les styles communs et le contenu textuel ; ce n'est pas un IDE HTML complet.

Le dimensionnement automatique de la région inférieure de WebKit reste un défaut de mise en page connu. Les téléchargements de Worker d'origine de fichier conservent également la limitation de lecture de fichier WebKit documentée. L'export de fichier Chromium et WebKit sur HTTP utilisent le téléchargeur partagé sans secours.
