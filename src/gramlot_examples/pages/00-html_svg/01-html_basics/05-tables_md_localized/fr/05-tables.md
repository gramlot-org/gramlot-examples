# Tableaux avec en-têtes et totaux

**Essayez:** Vérifiez un total de ligne et les totaux finaux. Dans votre propre copie, ajoutez une région à ROWS : la boucle et les calculs l'incluent automatiquement.

Un tableau avec en-têtes, lignes et un total. Vous apprenez comment transformer un petit ensemble de données en un tableau lisible sans répéter les déclarations de lignes.

**Utilise:** Source et HTML/SVG natif. Aucune liaison de données.

<details>
<summary>Plus de détails</summary>

**Objectif:** Dérivez les lignes et les totaux d'un seul ensemble de données fixe.

**Avant cette leçon:** [e03 · Listes](03-lists.md). 

## Lisez la page

`ROWS` contient Nord (12, 8), Sud (9, 11) et Ouest (15, 6). `thead`, `tbody` et `tfoot` donnent la structure du tableau ; `scope` identifie les en-têtes de lignes/colonnes. Python calcule `q1 + q2` avant d'écrire chaque cellule.

```python
for value in (q1, q2, q1 + q2):
    row.td(str(value))
```

Python construit Source sur le serveur ; son équivalent JavaScript le construit sur Node/Bun ou dans un Worker autonome. Les liaisons, les actions et toute logique s'exécutent dans le navigateur ; les chaînes Python contenant du JavaScript ne sont pas exécutées par Python.

## Essayez-le et prédisez le résultat

1. Vérifiez les totaux de lignes : 20, 20 et 21.
2. Vérifiez le pied de page : T1 = 36, T2 = 25, total = 61. Expliquez pourquoi les deux totaux utilisent les mêmes tuples.

## Modifiez-le et vérifiez par vous-même

Ajouter `("East", 2, 3)` à `ROWS` et rechargez.

**Réponse:** les nouveaux totaux de lignes 5 ; le pied de page devient 38, 28 et 66. Aucune arithmétique spécifique à une cellule n'a besoin d'être modifiée, car la boucle et les sommes lisent l'ensemble de données agrandi.

## Le même exemple à travers les étapes

Dans la leçon c01 ultérieure de la version 0.2.0, la même idée de total calculé devient `dataFormula`: les entrées modifient les données et le framework programme la recalcul. L'ancien calcul statique reste valide pour un rapport fixe.

## Limites et étape suivante

Les totaux sont fixés dans la Source construite. Modifier une constante nécessite une reconstruction/rechargement ; cela n'établit pas des formules dynamiques.

Continuez avec [e06 · Formulaires](../02-native_controls/01-forms.md). Voir aussi [la référence de création](https://gramlot.readthedocs.io/en/latest/docs/public/095-writing-pages.html) explique le contrat complet.

</details>
