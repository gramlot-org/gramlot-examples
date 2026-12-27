# Rapport statique

**Essayez ceci:** Lisez le rapport du résumé aux détails. Suivez comment les lignes et les totaux deviennent des tableaux et des graphiques ; ce sont des résultats d'exemple fixes, pas un service en direct.

Un rapport avec un résumé, un graphique et un tableau, tous construits à partir des mêmes données. Vous apprenez à réutiliser ces valeurs pour créer des vues cohérentes.

**Utilise:** Source et HTML/SVG natif. Aucune liaison de données.

<details>
<summary>Plus de détails</summary>

**Objectif:** Garder un résumé, un graphique et un tableau cohérents avec un seul ensemble de données.

**Avant cette leçon:** [e05 · Tableaux](../01-html_basics/05-tables.md), [e08 · Formes SVG](../03-svg/01-svg_shapes.md), [e09 · Composition SVG](../03-svg/02-svg_composition.md). 

## Lisez la page

`REGIONS` pilote le résumé, les barres SVG, la légende et le tableau. Initialement Nord = 12, Sud = 9 et Ouest = 15, total 36. Chaque largeur de barre est `value * 23`; la position du libellé utilise également cette valeur. Le titre SVG est un texte littéral séparé.

Python construit Source sur le serveur ; son équivalent JavaScript le construit sur Node/Bun ou dans un Worker autonome. Les liaisons, les actions et toute logique s'exécutent dans le navigateur ; les chaînes Python contenant du JavaScript ne sont pas exécutées par Python.

## Essayez et prédisez le résultat

1. Vérifiez le total 36 et le nombre de régions 3.
2. Comparez la barre la plus longue avec le tableau : Ouest a 15, donc sa barre fait 345 unités de viewBox de large.

## Changez-le et vérifiez par vous-même

Changez Nord de 12 à 14. Mettez à jour le titre SVG littéral de « Nord 12 » à « Nord 14 », puis rechargez.

**Réponse:** total 38, toujours trois régions, et la largeur de barre de Nord 322. Le tableau/graphique visible se recalcule à partir du tuple ; la description accessible avait besoin d'une modification explicite car elle est littérale.

## Limitations et étape suivante

Ceci est un rapport statique. Ne l'appelez pas un service de données en direct, et ne laissez pas la description accessible obsolète lorsque vous modifiez son ensemble de données.

Continuez avec [e12 · Page complète](03-complete_page.md). Voir aussi [la référence d'édition](https://gramlot.readthedocs.io/en/latest/docs/public/095-writing-pages.html) explique le contrat complet.

</details>
