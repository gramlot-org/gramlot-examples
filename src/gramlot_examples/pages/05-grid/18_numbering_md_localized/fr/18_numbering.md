# Numérotation et sommes cumulées

Trois formules ne sont pas stockées dans les lignes. Chaque grille les calcule sur ses propres lignes visibles, dans son propre ordre :

- `#` est le numéro de ligne, à partir de 1.
- `+=total` est la somme cumulée de `total`.

`%=total` est différent : c'est le pourcentage de chaque ligne du total de la colonne sur toutes les lignes, et il est écrit dans le Bag de ligne comme une formule normale.

## Essayez

- Lisez la **#** colonne et la **Cumul** colonne : la somme cumulée augmente
  ligne par ligne et se termine au total de la commande.
- Triez le prix unitaire en ordre décroissant. Les nombres redémarrent à 1 dans le nouvel ordre et la
  somme cumulée s'accumule dans cet ordre.
- Tapez `lamp` dans le champ de recherche. Les deux lignes visibles sont numérotées 1 et 2 et la
  somme cumulée redémarre. Les cellules de ces deux colonnes ont un
  arrière-plan différent : elles numérotent uniquement les lignes visibles. Les numéros d'en-tête de ligne d'une
  grille avec `rowHeaders=True` se comportent de la même façon.
- Effacez la recherche. Les nombres reviennent à 1..8 et l'arrière-plan disparaît.
- **% du total** ne change pas avec la recherche : il couvre toutes les lignes.

Trier ou rechercher par `#` ou par la somme cumulée est une erreur, car ces valeurs dérivent de l'ordre et ne sont pas des champs stockés ; cliquer sur leurs en-têtes ne trie pas.

## Lisez le code

```python
s.column('position', name='#', formula='#')
s.column('total', dtype='N', formula='quantity * price', calculated=True)
s.column('running', dtype='N', formula='+=total')
s.column('share', dtype='N', formula='%=total', calculated=True)
```

Une formule qui dépend d'une valeur de vue est aussi une valeur de vue. L'arrière-plan distinct est la couleur du thème `--gramlot-grid-filtered-numbering-background`. Deux grilles sur les mêmes lignes afficheraient chacune leur propre numérotation.
