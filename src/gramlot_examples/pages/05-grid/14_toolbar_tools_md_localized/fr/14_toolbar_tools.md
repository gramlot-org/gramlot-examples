# Outils de barre d'outils · export, impression et numéros de ligne

Un FrameGrid sur huit lignes de commande. Trois commutateurs booléens ajoutent des outils de barre d'outils :
`export=True`, `printRows=True` et `advancedTools=True`. Chaque outil est une commande de barre d'outils qui atteint la grille de son cadre.

## Essayez-le

- Tapez `lamp` dans le champ de recherche. Deux lignes restent.
- Ouvrez l'icône de téléchargement (son infobulle est **Exporter**) et choisissez **CSV**. Le navigateur télécharge `grid.csv` avec les deux
  lignes visibles dans l'ordre d'affichage, les en-têtes de colonne d'abord et les valeurs comme la grille les affiche.
  les affiche.
- Triez Prix unitaire par ordre décroissant, effacez la recherche et exportez **JSON**. Le fichier
  est un tableau d'objets indexés par champ, avec des valeurs brutes, dans l'ordre trié.
- Exporter **TYTX**, **XML** et **Excel**. TYTX et XML conservent les étiquettes de ligne. Excel
  écrit les nombres sous forme de cellules numériques.
- Sélectionnez **Imprimer**. Le navigateur imprime les lignes visibles sous forme de tableau simple.
- Ouvrez le **…** menu (**Outils avancés**) et sélectionnez **Numéros de ligne**. Les numéros de ligne apparaissent ;
  sélectionnez-le à nouveau pour les masquer. Le menu répète Exporter et Imprimer.

## Lisez le code

```python
frame = main_content.frameGrid(
    storepath='.rows', rowMode='attributes', searchOn=True,
    export=True, printRows=True, advancedTools=True, height='340px')
```

`export=True` propose CSV, JSON, TYTX, XML et Excel. Une liste telle que
`export='csv,json'` restreint les formats. Le nom du fichier est l'étiquette de grille plus l'extension de format. Seules les lignes visibles et les colonnes visibles sont exportées, donc une recherche, un tri ou un filtre de colonne change le fichier.

`printRows` et `advancedTools` suivent le même motif que `searchOn`: un commutateur sur le cadre compose une barre d'outils `menuline` dont la commande appartient à `grid`
cet espace de noms. `grid:lineNumbers` bascule `rowHeaders`. Une valeur littérale change la Source de grille ; un `^` pointeur écrit Data à la place.

Les lignes d'exemple se trouvent dans le `_data.tytx`adjacent, avec des prix décimaux exacts. Rien n'est envoyé à un serveur.
