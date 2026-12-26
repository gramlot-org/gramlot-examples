# Ensembles de clients

Appuyer sur **Ajouter John**, **Ajouter Mark** et **Ajouter Fred**. Chaque bouton ajoute une colonne de cases à cocher à la même grille. Cochez un client pour John et Fred : les ensembles sont indépendants. Appuyer à nouveau sur Ajouter conserve les appartenances existantes.

## Les données

Le fichier compagnon `_data.tytx` fournit trois enregistrements de clients, une colonne Client initiale et trois chaînes vides sous `sample.sets`. L'exemple n'utilise aucune base de données ni point de terminaison. Chaque ensemble stocke les ID de clients sous forme de texte séparé par des virgules ; une chaîne vide signifie aucun membre. Les valeurs sous la grille affichent ces chaînes par des liaisons ordinaires.

## Ajouter une colonne

Les pages Python et JavaScript utilisent la méthode partagée `addSet` Logic en compagnon JavaScript. Elle change la **structure Bag**, que la grille observe déjà. Elle ne reconstruit pas la grille ni ne modifie les enregistrements de clients.

Les colonnes de cases à cocher viennent en premier, avec les libellés compacts J, M et F. Leur `title` conserve le nom complet pour les info-bulles et les libellés accessibles.

Les attributs de colonne sont :

- `check='multiple'`: cases à cocher d'appartenance indépendantes.
- `checked='^.sets.john'`: la chaîne Data lue et mise à jour par cette colonne, relative au chemin de données de la grille.
- `checkedField='id'`: le champ de ligne identifiant un client ; ce n'est pas le nom affiché.

Une structure de grille déclarative peut utiliser les mêmes attributs :

```python
struct.column('john', name='John', check='multiple',
              checked='^.sets.john', checkedField='id')
```

L'ajout ou la suppression d'un ID remplace la chaîne Data, donc les liaisons et les autres grilles observant le même ensemble se mettent à jour aussi. L'appartenance utilise le littéral `(',' + value + ',').includes(',' + id + ',')`: `C1` ne correspond pas à `C10`, et la ponctuation n'est pas une expression régulière. Les ID doivent être des chaînes non vides sans virgules.

## Portée

Cette leçon change l'appartenance d'un seul client visible à la fois ; elle n'a pas besoin que tous les enregistrements soient chargés. Les ID absents des lignes actuellement chargées restent dans l'ensemble. La suppression d'une colonne de la structure n'efface pas sa chaîne Data. Ces colonnes externes ne sont pas des champs de ligne et sont exclues du tri et de la recherche ordinaires des champs. L'affectation en masse, les unions et les différences sont en dehors de cette leçon.

## Combiner les ensembles avec la recherche

Commencez par ajouter les colonnes et attribuez Acme à John et Fred, Birch à John uniquement et Cedar à Fred uniquement.

- **John** affiche Acme et Birch, y compris les clients partagés avec d'autres vendeurs.
- **John et Fred** affiche uniquement Acme : intersection, pas union.
- **Tous** supprime uniquement le filtre d'ensemble ; les appartenances et toute recherche restent inchangées.

Taper `Birch` dans le champ de recherche de la grille. John affiche toujours Birch, tandis que John e Fred n'affiche aucune ligne. Choisir Tutti : Birch reste visible car la recherche s'applique toujours. Effacer la recherche pour voir tous les clients à nouveau.

Le binding ordinaire `setFilter` paramètre contient des champs de colonne de case à cocher : `john`, `john,fred`, ou une chaîne vide. Le `filterSets` méthode garantit que ces colonnes existent avant de le modifier. La grille résout leurs `checked` chemins et combine leurs appartenances à ID avec AND. Sa base `filter`, la recherche et la contribution d'ensemble restent séparées ; effacer ou remplacer l'une n'efface pas les autres.

Si vous décochez John tout en affichant John, cette ligne disparaît immédiatement de la vue mais reste dans le Bag client. Les modifications externes aux chaînes d'ensemble mettent à jour la vue également. Aucune ligne n'est copiée, supprimée ou réécrite par le filtrage.

Le filtrage par ensemble nécessite actuellement un Bag résident complet. Une grille avec `windowInfo` rejette une `setFilter` plutôt que de prétendre que les lignes chargées constituent le résultat complet. Le filtrage d'ensemble distant nécessite un contrat de fournisseur futur.
