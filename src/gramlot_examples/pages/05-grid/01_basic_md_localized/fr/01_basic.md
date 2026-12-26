# Grille basique · Valeurs de Bag

Commencez avec trois colonnes et un Bag dont les valeurs de ligne sont des Bags.

## Essayez

Comparez chaque ligne visible avec le Data d'exemple. Ceci est la plus petite grille : storepath, rowMode et une structure déclarée.

## Lire le code

`rowMode='values'` lit chaque champ du Bag imbriqué de la ligne. `storepath='.rows'` est relative à `datapath='sample'`. Trois `struct().column(...)` déclarent les champs visibles. Aucune frame, barre d'outils ou gestionnaire d'événements d'application n'est nécessaire.

Le `_data.tytx` fournit les lignes d'exemple. Les cellules sont en lecture seule. Utilisez les paramètres de la galerie pour comparer les thèmes et le mode clair/sombre. Le rechargement restaure le Data d'exemple ; ces exemples n'enregistrent pas sur un serveur.
