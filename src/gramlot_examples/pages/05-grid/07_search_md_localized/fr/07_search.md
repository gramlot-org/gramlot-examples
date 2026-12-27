# Rechercher · texte, nombres et dates

Une FrameGrid, huit produits d'exemple et un contrôle de recherche. Le champ arrondi contient le sélecteur de colonne, l'icône de recherche et un bouton d'effacement interne. Le bouton d'effacement n'apparaît que s'il y a du texte. L'étiquette de colonne a un arrière-plan subtil distinct ; le focus utilise une bordure neutre sans halo externe. Cliquez sur l'icône d'information encerclée pour obtenir des instructions adaptées à la colonne sélectionnée.

## Essayer

| Choisir | Saisir | Résultat |
| --- | --- | --- |
| Toutes les colonnes | `lamp` | Lampe laiton et Lampe de bureau |
| Produit | `lamp\|desk` | Lampe laiton, Bureau chêne et Lampe de bureau |
| Catégorie | `^Furniture$` | Les quatre enregistrements de mobilier |
| Quantité | `> 2` | Quatre produits avec plus de deux unités |
| Quantité | `= 0` | Lampe suspendue |
| Prix unitaire | `<= 100` | Lampe laiton, Lampe de bureau et Applique murale |
| Mise à jour | `>= 2026-10-15` | Cinq produits mis à jour le 15 octobre ou après |

Le texte est une expression régulière insensible à la casse. Un mot simple recherche partout ;
`^` et `$` ancrent son début/fin, et `|` signifie l'une ou l'autre alternative. **Toutes les colonnes**
recherchent leur texte affiché. Une colonne nombre/date sélectionnée compare sa valeur Bag brute, en utilisant `=`, `>`, `>=`, `<`, `<=` ou `!` (pas égal).

Utilisez la ponctuation décimale et les dates locales de votre navigateur ; les dates ISO sont également acceptées. Aucune locale n'est imposée par cette page. L'entrée reste visuellement vide jusqu'à ce que vous tapiez. Cliquez sur **Instructions de recherche** (le i encerclé) pour la syntaxe de la colonne sélectionnée ; cliquez à l'extérieur ou appuyez sur Échap pour fermer les instructions.

Saisir `>` seul dans Quantité : une explication apparaît et le dernier résultat valide reste visible. Terminez la comparaison pour l'appliquer. L'internal **×** ou **Échap**
efface l'entrée et restaure toutes les lignes. Changer de colonne efface l'ancienne requête. Trier un en-tête, rechercher puis effacer préserve le tri actuel.

## Lire le code

```python
frame = pane.frameGrid(
    storepath='.rows', rowMode='attributes', searchOn=True, height='330px')
s = frame.grid.struct()
s.column('description', name='Product')
s.column('quantity', name='Quantity', dtype='L')
s.column('price', name='Unit price', dtype='N')
s.column('updated', name='Updated', dtype='D')
```

`searchOn=True` active Toutes les colonnes plus les colonnes déclarées. Utilisez
`searchOn='Product:description,Stock:quantity'` pour un menu restreint avec vos propres légendes, ou `searchOn='*LRN'` pour les colonnes numériques uniquement.

Le filtre accepté et le derived `filtered` appartiennent à la vue de collection de cette grille. Les enregistrements Bag d'origine sont partagés et inchangés. La recherche est résidente et n'envoie pas de requête à un serveur. L'adjacent `_data.tytx` stocke les données d'exemple ; Python et JavaScript créent une Source équivalente. La leçon n'ajoute pas de filtrage local à l'application, de gestionnaires d'événements ou de style de composant en doublon.
