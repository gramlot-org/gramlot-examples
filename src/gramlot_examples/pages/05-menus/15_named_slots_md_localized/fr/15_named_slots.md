# Emplacements nommés pour une liste de colisage

Choisir **Nouvelle ligne** et **Boîte de stylos**. Une nouvelle ligne apparaît avec la quantité 12. Sélectionnez-la pour essayer **Dupliquer** ou **Supprimer**. Utiliser **Filtrer les lignes** pour trouver Blocs-notes, puis effacer le filtre.

Double-cliquez sur le **nom du produit** pour ouvrir son Formulaire. Utilisez les flèches pour visiter une autre ligne. Effacez Produit et quittez le champ. Cliquez sur le voyant d'état rouge pour voir quel champ nécessite une attention. Entrez un produit et enregistrez. La Grille affiche la modification jusqu'à ce que vous rechargiez la leçon.

## Où va chaque commande ?

| Propriétaire | Noms dans la barre d'outils | Résultat |
| --- | --- | --- |
| Page | `heading,*,languageSelector` | `heading_text` fournit le texte à la propriété personnalisée de la leçon `slot_heading`. Le sélecteur standard propose les langues configurées. |
| Grille | `addrow,duprow,delrow,\|,*,searchOn` | Le menu prédéfini, les commandes de sélection et le filtre agissent sur la liste de colisage. La quantité supporte également l'édition en ligne. |
| Formulaire lié | `navigation,*,semaphore,\|,formcommands,locker` | Parcourez la collection, inspectez la validation, modifiez l'enregistrement actuel ou verrouillez-le. |

Le Générateur développe les noms d'emplacements lors de la création de la page. Une barre verticale sépare les groupes et un astérisque occupe l'espace libre. La Grille et le Formulaire fournissent les cibles de commande.

`navigation` se développe en premier, précédent, suivant et dernier. `formcommands` se développe en supprimer, ajouter, rétablir et enregistrer. Le magasin de mémoire utilise `identifier="nodelabel"` donc deux lignes peuvent avoir le même nom de produit et ouvrir quand même des enregistrements séparés.
