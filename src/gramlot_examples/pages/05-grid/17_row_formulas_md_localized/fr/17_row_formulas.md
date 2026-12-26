# Formules de ligne · totaux, TVA et chaînes

Une colonne avec un `formula` calcule son champ pour chaque ligne et écrit le résultat dans le Bag de la ligne. Les lignes de commande ci-dessous calculent le total de la ligne, le montant de la TVA et le montant brut.

## Essayez

- Modifiez la Quantité dans une ligne et quittez la cellule. Total, montant de la TVA et Montant brut suivent dans
  cette ligne.
- Modifiez **TVA %** au-dessus de la grille pendant la saisie (`live=True`). Le montant de la TVA et le
  montant brut de chaque ligne suivent ; les données de la page `sample.vat` constituent l'entrée.
- Modifiez le Prix unitaire. Total, puis montant de la TVA, puis Montant brut sont recalculés dans cet
  ordre.
- Ouvrez l'Inspector : les résultats de la formule sont écrits dans les nœuds de ligne, donc toute
  autre grille ou formulaire sur les mêmes lignes les voit.

## Lisez le code

```python
s.column('total', dtype='N', formula='quantity * price', calculated=True)
s.column('tax', dtype='N', formula='total * vat / 100',
         formula_vat='^.vat', calculated=True)
s.column('gross', dtype='N', formula='total + tax', calculated=True)
```

Les noms de formule font référence aux champs de ligne et aux `formula_<name>` paramètres. `formula_vat`
écrit `^.vat` recalcule quand ces données changent ; `=path` lirait la valeur actuelle sans déclencher, et toute autre valeur est un littéral. Le chemin est relatif au conteneur `datapath`, ici `sample`.

Les colonnes forment une chaîne : `gross` dépend de `tax`, qui dépend de `total`. La grille les évalue dans l'ordre des dépendances, peu importe où elles sont déclarées, et rejette un cycle. `calculated=True` calcule la formule quand la grille se configure ; sinon elle s'exécute d'abord quand une dépendance change.

Les prix et la TVA sont des Decimals exacts (`dtype='N'`). Les formules ici sont une arithmétique simple, elles sont donc évaluées sans compiler le code et conservent la précision Decimal. Une formule recalcule quand une valeur confirmée atteint le Bag, pas pendant qu'un brouillon est en cours de saisie. D'autres expressions JavaScript sont également possibles ; elles s'exécutent uniquement à partir d'un `struct` en ligne et nécessitent une page qui autorise l'évaluation en ligne.
