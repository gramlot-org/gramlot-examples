# Sélection · aucune, simple et multiple

Une grille sélectionne les lignes selon `selectionMode`. Le groupe de boutons radio au-dessus de la grille écrit le mode dans Data, et la grille le lit. La liste sous la grille affiche ce que la grille publie.

## Essayer

- Choisir **Multiple** (par défaut). Cliquez sur une ligne, puis Ctrl/Cmd+cliquez sur une autre pour basculer
  son état, et Maj+cliquez pour sélectionner la plage à partir de la première. Ctrl/Cmd+A sélectionne
  toutes les lignes visibles.
- Lire **selectedPkeys**: les identités des lignes sélectionnées, dans l'ordre de la
  sélection. **selectedId** est la ligne courante. **selected_description** énumère les
  descriptions distinctes. **selectionLength** compte les lignes sélectionnées.
- Choisir **Simple**. Un clic sélectionne une ligne et les flèches Haut/Bas déplacent la ligne courante.
  Les lignes déjà sélectionnées restent sélectionnées jusqu'au prochain clic.
- Choisir **Aucune**. La sélection est effacée, les clics ne sélectionnent rien et la liste
  reste vide.
- Triez un en-tête ou recherchez avec un filtre qui exclut une ligne sélectionnée : un tri préserve la sélection, tandis qu'une ligne qui quitte l'affichage quitte la sélection.

## Lire le code

```python
frame = main_content.frameGrid(
    storepath='.rows', rowMode='attributes', rowHeaders=True,
    selectionMode='^.mode', selectedId='^.id', selectedPkeys='^.keys',
    selected_description='^.names', height='300px')
```

Le libellé du nœud identifie la ligne (`r1`, `r2`, …). La grille écrit uniquement dans les chemins de publication qu’elle déclare. Ici, il s’agit de `selectedId`, de `selectedPkeys` et de la famille `selected_<field>`. La grille écrit toujours `selectionLength` à côté des autres chemins. Les chemins `selectedIndex`, `selectedRowidx`, `selectedNodes` et `selectedRowData` fonctionnent de la même façon.

La grille déclare `selectionMode` et `selected_<field>`, donc `frameGrid` les achemine vers la grille sans préfixe. Les chemins sont relatifs au conteneur
`datapath`, donc la page sous la grille les lit avec `^.id`, `^.keys`, `^.names`
et `^.selectionLength`. La sélection n'est jamais comptée comme une modification de l'édition.
