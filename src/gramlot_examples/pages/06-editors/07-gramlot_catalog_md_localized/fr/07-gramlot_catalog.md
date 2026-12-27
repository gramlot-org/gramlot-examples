# Explorez les composants avec gramlotCatalog

Appuyez sur l'icône de palette pour ouvrir le catalogue. Déplacez la fenêtre par sa barre de titre ou redimensionnez-la depuis un coin. Fermez-la et appuyez à nouveau sur la palette pour la rouvrir.

Dans **Gramlot**, changez **Variant** de **Default** à **primary**. Le bouton change et l'extrait Python gagne `variant="primary"`. Choisissez **Default** à nouveau pour supprimer cet argument.

Cherchez `horizontalSlider` et sélectionnez-le. Le catalogue crée un aperçu en direct pour les composants avec un exemple autonome. Pour les autres entrées, utilisez la déclaration pour voir quels paramètres le composant nécessite.

Sélectionnez un widget pour inspecter ses **variables CSS** et leurs valeurs dans le thème actuel.

Dans **Icons**, ouvrez **base → formatting** pour comparer les dessins Regular et Fill pour `align-left`, ou recherchez une icône par nom. Utilisez **Icon size (px)** dans la barre d'outils pour redimensionner les deux aperçus. Le **Options** tiroir vous permet d'ajuster le glyphe et sa boîte pour Normal, Hover, Selected et Checked. Un administrateur du site peut enregistrer la sélection d'icône optionnelle pour le site et le paramètre de style pour le thème actuel.

## Choisissez le composant de départ

Le bouton définit `.open` à true. La fenêtre flottante se lie à cette valeur et la efface lorsque vous fermez la fenêtre. Son centre contient le catalogue avec `datapath=".catalog"`. Un seul `dataSetter` sur ce nœud Source définit `.components.selectedPath` à `buttons.button` lorsque l'exemple s'ouvre.

Définissez `.selectedPage` à `icons` pour ouvrir la grille d'icônes ou `gramlot` pour revenir à l'arborescence des widgets. Utilisez `html` et `svg` pour leurs arborescences d'éléments.
