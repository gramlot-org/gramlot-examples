# Sankey

Afficher un budget mensuel sous forme de flux entre des nœuds.

## Essayer

Modifier un **Montant**. Le lien s'élargit ou se rétrécit. Renommer un **À** valeur : le nœud est renommé ou un nouveau nœud apparaît.

Créer une boucle, par exemple définir **À** de la `Savings` → `Pension` ligne à `Salary`. La zone de graphique affiche une erreur nommant le cycle. Annulez la modification et le graphique revient.

Vider un montant : ce lien est omis, jamais dessiné comme zéro.

## Lisez les déclarations

- `captionField='source'` est l'origine d'un lien et `secondCaptionField='target'` sa destination. La mesure unique `amount` est sa largeur.
- Les nœuds sont les noms distincts trouvés dans les deux colonnes. Ils ne sont déclarés nulle part ailleurs.
- Un cycle ne peut pas être dessiné par un sankey. Le graphique le signale au lieu de rester vide.
- Un montant négatif est également une erreur.
- Seul le moteur ECharts dessine un sankey.

## Ce que cela enseigne

Un graphique peut être construit à partir de lignes qui décrivent des relations. La grille modifie les relations et le graphique en dérive les nœuds.
