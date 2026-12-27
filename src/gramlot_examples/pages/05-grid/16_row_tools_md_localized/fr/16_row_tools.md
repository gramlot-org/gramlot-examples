# Outils de lignes · ajouter, dupliquer et supprimer

Trois autres commutateurs de `frameGrid` modifient les lignes du Bag du magasin :
`addrow`, `duprow` et `delrow`. Elles nécessitent une colonne modifiable, et `duprow` et
`delrow` nécessitent également un mode de sélection. `gridsemaphore` affiche le statut d'édition.

## Essayez

- Sélectionner **Ajouter une ligne**. Une ligne apparaît à la fin avec la description `New item` et
  la quantité 1, les valeurs de `addrow_defaults`. Double-cliquez sur une cellule pour l'éditer.
- Sélectionnez deux lignes (Ctrl/Cmd+clic) et choisissez **Dupliquer**. Chaque ligne sélectionnée est
  copiée vers une nouvelle ligne avec une nouvelle identité.
- Sélectionnez une ligne et choisissez **Supprimer**. Les lignes sélectionnées sont supprimées.
- Observez les compteurs **Erreurs** et **Modifications** à la fin de la barre d'outils. Ajouter,
  dupliquer ou supprimer une ligne incrémente **Modifications**; une valeur invalide dans une
  cellule éditée incrémente **Erreurs**.

## Lisez le code

```python
frame = main_content.frameGrid(
    datapath='sample', storepath='.rows', rowMode='attributes',
    selectionMode='multi', addrow=True,
    addrow_defaults={'description': 'New item', 'quantity': 1},
    duprow=True, delrow=True, gridsemaphore=True, height='340px')
```

Chaque outil est une commande de barre d’outils de `grid` cet espace de noms : `grid:addrow`,
`grid:duprow` et `grid:delrow`. Elles modifient le Bag de ligne, de sorte que les formules, les totaux et la session d'édition voient les nouvelles lignes comme tout autre modification.

`gridsemaphore=True` ajoute une `editingStatus` à la barre d'outils. Le cadre devient le formulaire dont le grille utilise la session, donc le cadre a besoin de son propre `datapath`; le voici
`sample`. Sans colonne modifiable, ou sans mode de sélection pour `duprow` et
`delrow`, la grille signale une erreur lors de sa configuration. Le rechargement de l'exemple restaure les données d'exemple : rien n'est enregistré dans une base de données.
