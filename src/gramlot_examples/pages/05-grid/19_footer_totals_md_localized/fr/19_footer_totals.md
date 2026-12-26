# Totaux de pied de page

Une ligne de pied de page additionne les colonnes. `footer='Totals'` affiche la ligne avec une légende, et
`totalize=True` sur une colonne additionne son champ.

## Essayez

- Lisez le pied de page : la quantité totale et le total de la commande, formatés avec
  `footer_format='0.00'`.
- Sous la grille, **Total de la commande** est un élément de page lisant la même somme à partir de
  `^.totalize.total` dans Data.
- Cherchez `lamp`. La grille affiche deux lignes, mais le pied de page et le total de la page
  ne changent pas : les totaux couvrent chaque ligne du magasin, non seulement les lignes affichées.
- Ouvrez Inspector et trouvez `sample.totalize`. La grille écrit un chemin pour chaque
  colonne totalisée.

## Lisez le code

```python
frame = main_content.frameGrid(
    storepath='.rows', rowMode='attributes', footer='Totals', searchOn=True, height='340px')
s.column('quantity', dtype='L', totalize=True)
s.column('total', dtype='N', formula='quantity * price', calculated=True,
         totalize=True, footer_format='0.00')
main_content.div().span('^.totalize.total', dtype='N', format='0.00')
```

`footer=True` affiche la ligne sans légende. `totalize=True` publie la somme à
`.totalize.<field>` relatif à la Source de la grille. Une valeur textuelle, `totalize='.summary.done'`, donne un autre chemin Data. Les totaux sont également publiés quand aucune ligne de pied de page n'est affichée. Les booléens comptent comme 0 et 1.

`footer_value` définit un texte de pied de page fixe pour une colonne. Un total qui ne peut pas être calculé est publié sous forme de null et affiché comme un tiret avec l'erreur en infobulle. Les totaux des lignes filtrées ne sont pas publiés.
