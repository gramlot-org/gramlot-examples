# Filtres de colonne

Ouvrez l'entonnoir à côté **Ville**. Initialement Milan a 2 clients, Turin 2, Rome 1 et Vide 1. Toutes les valeurs sont autorisées jusqu'à ce que vous modifiiez la sélection.

## Essayez la composition

1. Appuyez sur **Aucune**, puis vérifiez **Milan** et **Turin**: les valeurs dans une colonne se combinent avec OU.
2. Ouvrez **Catégorie**, sélectionnez uniquement **Détaillant**: les différentes colonnes se combinent avec ET.
3. Rouvrez Ville : les comptages sont maintenant Milan 1, Turin 1, Rome 0, Vide 1. Ils respectent Catégorie mais ignorent délibérément la sélection propre de Ville. Vous pouvez ajouter une autre ville sans effacer le filtre actuel.
4. Choisissez **John e Fred** pour intersecter également les deux ensembles d'ID. Recherchez un nom de client pour affiner davantage la même vue.
5. Choisissez **Tous**: seule la restriction d'ensemble disparaît ; la recherche et les sélections de colonne demeurent.

**Réinitialiser** efface uniquement la colonne ouverte. **Aucune** est un filtre actif ne correspondant à aucune ligne, pas une demande de l'effacer. **Tous** sélectionne explicitement les valeurs énumérées. Les valeurs sélectionnées restent dans le menu même à comptage zéro ou si aucun enregistrement correspondant ne subsiste dans le Bag. L'entonnoir et le bord d'en-tête marquent un filtre actif. Échap ferme la fenêtre contextuelle et remet le focus sur son bouton.

## Lisez le code

`columnFilters=True` active les menus d'en-tête de grille partagée ; l'exemple ne crée pas de menus, ne compte pas les lignes ni ne câble les événements du navigateur. `frameGrid` fournit le contrôle de recherche normal. `setFilter` utilise les colonnes de case à cocher John/Fred externes introduites dans Ensembles de clients. Leurs légendes abrégées conservent les `title` étiquettes complètes.

Adjacent `_data.tytx` fournit six clients inventés et les chaînes d'appartenance initiales. Les six lignes sont déjà dans le Bag résident. Une grille avec `windowInfo` rejette `columnFilters=True`: une fenêtre chargée ne peut pas fournir de valeurs et de comptages distincts complets.

## Ce qu'un comptage signifie

Chaque comptage applique le filtre de base ET la recherche ET les ensembles ET tous les autres filtres de colonne. Il exclut uniquement le filtre de la colonne actuelle. Modifier une ligne ou un ensemble recalcule les comptages et les lignes visibles, y compris les modifications des enregistrements actuellement masqués. Les filtres ne réécrivent jamais les enregistrements ni n'effacent les appartenances.

Les sélections comparent les valeurs saisies plutôt que les étiquettes formatées. Le texte vide et les valeurs nulles partagent l'option **Vide** ; zéro et faux sont des valeurs ordinaires. Les nombres, booléens et dates conservent leurs types. Les cellules agrégées, les facettes distantes et les modifications d'enregistrements en masse sortent de cet exemple.

### Rechercher dans la fenêtre contextuelle

La fenêtre contextuelle utilise frameGrid avec la même searchBox et le même CSS de thème que la grille externe. Sa grille Gramlot partagée affiche : case à cocher, valeur et nombre de lignes. La searchBox partagée (Valeur et loupe) réduit uniquement cette grille interne, avec un texte insensible à la casse littéral. Les sélections masquées restent sélectionnées ; effacer cette recherche restaure la liste, sans modifier la recherche de la grille principale ni ses critères. « Tous » et « Aucun » agissent sur toutes les valeurs de la colonne, y compris les valeurs masquées par la recherche contextuelle ; « Réinitialiser » supprime uniquement ce critère de colonne. Cliquez sur « Valeur » ou « Lignes » pour trier les choix. La fenêtre contextuelle réutilise son instance de grille lorsqu'elle est rouverte.

## Dates et périodes

Ouvrir **Date d'adhésion**. Entrer **Mars 2026** dans **De** (**marzo 2026** avec locale italienne) : l'éditeur de date partagé remplit « De » avec le 1er mars et « À » avec le 31 mars. Trois clients restent. Vous pouvez également utiliser le calendrier, une date localisée, ou une période relative telle que **le mois dernier** (relatif à aujourd'hui). Cela ne nécessite que `dtype="D"` sur la colonne : les contrôles de plage sont fournis par la grille.

Les deux extrémités sont inclusives ; laisser l'une vide signifie une extrémité ouverte. Les dates vides ne correspondent pas à une plage. Modifier une plage valide sélectionne toutes les dates de cette plage ; les cases à cocher individuelles l'affinent alors. Récocher chaque date revient à la plage pure, donc les nouvelles dates à l'intérieur correspondront également. Les décomptes excluent toujours le critère « Date d'adhésion » complet et respectent tous les autres filtres.

Effacer « De » efface aussi « À » et conserve les dates cochées comme sélection explicite. **Réinitialiser** supprime à la place à la fois la plage et la sélection de date. Un texte non valide ou incomplet et des extrémités inversées laissent le dernier filtre accepté en vigueur et affichent une erreur. Pour les colonnes datetime, la journée entière de l'extrémité est incluse, en utilisant la même convention de fuseau horaire que leur affichage.

La fenêtre contextuelle réutilise `dateTextBox(value="^.from", period_to=".to")`: `period_to` est la destination de données relative pour la fin d'une période acceptée. Sans elle, une dateTextBox accepte une seule date. La page elle-même n'a pas de gestionnaires d'analyse de date ou de filtre.

La légende de recherche se trouve en dehors de la capsule d'entrée. Son petit chevron ouvre le menu Labelbox partagé (`lbl_value`/`lbl_values`), également utilisé par les en-têtes de groupe ; la fenêtre contextuelle de grille utilise la même searchBox et le même CSS.
