# texteCase

Sélectionnez plusieurs valeurs en conservant leurs **codes** dans Données et affichant leurs
**descriptions**. Trois groupBoxes séparent Inline, Popup et Hierarchy. Un seul parent limite la page à `34rem`avec un espacement entre les groupes ; il se réduit sur les écrans étroits. Les groupes organisent les contrôles sans introduire un nouveau chemin Données, de sorte que les deux contrôles de ville partagent toujours la même valeur.

L'élément adjacent `02-checkbox_text_data.tytx` fournit les codes de ville initiaux et le Bag d'options vide ; `main` déclare uniquement les contrôles et le chargement distant.

## Inline

Le premier contrôle omet `popup`: sa valeur par défaut est `False`. Seules les cases à cocher sont visibles, sans champ de texte ni chevron. La comboBox Columns compacte propose 1, 2 ou 3 ; `columns="^columns"` observe le choix et `cols="==Number(columns)"` convertit son texte en entier requis par la mise en page. Le contrôle optionnel Lecture seule lie `readonly` dans tous les trois exemples.

## Popup et descriptions modifiables

Le deuxième contrôle utilise `popup=True`. Son chevron intégré ouvre les mêmes choix. Les deux contrôles de ville lient `value="^cities"`, de sorte que modifier l'un met immédiatement à jour l'autre. Le `code` ci-dessous affiche la vraie valeur Données.

`MI:Milano` associe un code à une description. Données initiales `MI,TO,CO` se lit donc
`Milano,Torino,Como`. Ajoutez `,pa`, choisissez Pavie ou terminez de la saisir, et appuyez sur Entrée : Données devient `MI,TO,CO,PV`. Supprimez une description pour supprimer son code. Effacez le texte ou décochez chaque ville pour null. Les cases s'enregistrent immédiatement ; le texte s'enregistre à l'appui sur Entrée ou quand vous quittez le champ. Échap annule une édition inachevée.

Les descriptions inconnues ou ambiguës restent un brouillon sur Source, laissent Données inchangées et empêchent l'acceptation du formulaire. La correspondance ignore la casse. Utilisez les cases à cocher pour les captions en double ou contenant des virgules. `_dv_displayedValue` sur le nœud de valeur contient les descriptions résolues ; ce n'est pas la sélection stockée.

## Hierarchy

`hierarchical=True` réutilise l'arborescence de cases à cocher de Gramlot sur le Bag original. Cet exemple est inline ; ajoutez `popup=True` pour placer le même arbre dans le popup. Cochez **manuel** et développez-le : ses enfants suivent la case, tandis que **fixe** reste coché et ne peut pas être modifié. `checkChildren=True` est la valeur par défaut.

`dataRemote` charge le Bag d'options via le petit point de terminaison. Le point de terminaison construit la hiérarchie et déclare le nœud désactivé ; aucun code de vérification d'application n'est nécessaire. La valeur contient des chemins tels que `manual.guide`. Utilisez `identifier="code"`
pour les codes explicites sur chaque nœud, et `labelAttribute="caption"` pour les captions. Les codes des branches non chargées sont reconnus après le chargement. La saisie ne charge pas toute la hiérarchie. Voir **Choix hiérarchiques** pour un exemple avec des enfants différés.

## Listes plates distantes

Pour des choix de base de données plats, utilisez `dbtable` ou un point de terminaison `method` à la place de `values`. La liste complète éligible est chargée, y compris toute condition configurée. Consultez l'exemple de case à cocher de base de données ; les Bags hiérarchiques continuent à utiliser `dataRemote`.
