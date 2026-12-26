# Afficher un booléen sous forme de commutateur

**Essayez:** Cliquez sur le commutateur ou donnez-lui le focus et appuyez sur Espace. La case à cocher ordinaire suit le même booléen ; comparez les comportements lecture seule et désactivé.

Un commutateur et une case à cocher partagent un booléen. Comparez leur apparence, leurs libellés et leur état lecture seule.

**Utilise:** les collections inputs et layout 0.3, labelbox et les liaisons Source/Data. Pas de base de données, service d'enregistrement de formulaire ou points de terminaison.

<details>
<summary>Plus de détails</summary>

`checkbox(mode="switch")` conserve la valeur booléenne existante, labelbox, la validation et l'édition native de la case à cocher. Son entrée interne expose `role="switch"`; Espace le bascule. `readonly` et `disabled` empêchent les modifications. Le mode par défaut reste `checkbox`. Le premier commutateur utilise `switch_color="^switch_color"`, initialement violet. Modifiez cette valeur Data pour changer la couleur de la piste active ; définissez-la sur null pour restaurer le thème. L'état désactivé et les autres commutateurs conservent leurs couleurs de thème. Sinon, les couleurs suivent le thème et le mode tactile agrandit la zone de libellé cliquable.

</details>
