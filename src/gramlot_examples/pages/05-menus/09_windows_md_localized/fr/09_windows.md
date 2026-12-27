# Commandes de fenêtre

`dialog` et `floatingPane` proviennent de la collection de mise en page. `html_dialog` signifie toujours du HTML natif et reste disponible pour les utilisations du framework de bas niveau.

```python
window = root.dialog(title="Editor", open="^editor.open",
                     movable=True, resizable=True, collapsible=True,
                     maximizable=True, maximized="^editor.maximized",
                     beforeClose="beforeClose", width="440px", height="360px")
frame = window.frame
frame.top.menu(presentation="bar").menuline("documenti:save")
frame.center.contentPane(frameTarget=True, selfsubscribe_save="save")
frame.bottom.menu(presentation="bar").menuline(caption="Close", action="closeWindow")
```

La frame est un enfant Source, avec les mêmes cinq assistants de région qu'une framePane autonome. Les contrôles de titre de fenêtre sont du chrome séparé. L'ouverture/réduction et la géométrie peuvent se lier aux Data ; un déplacement/redimensionnement complété écrit la géométrie une fois. Les `^` écritures simples se répercutent ; les liaisons littérales et en lecture seule conservent les règles de composant standard.

Dialog bloque l'interaction avec le document, même en réduction. Floating est non-modal. Le déplacement/redimensionnement/réduction de Dialog sont désactivés par défaut ; floating est activé par défaut. Les deux démarrent fermés et permettent la fermeture. La réduction conserve la frame et restaure ses dimensions agrandies. La fermeture conserve le contenu monté et les brouillons ; la suppression de Source supprime la fenêtre.

`beforeClose` est une méthode Logic nommée appelée avec la fenêtre Source et `{reason}`. Elle retourne bool ou Promise<bool>; false rejette. X, Escape et Source
`requestClose(reason)` utilisent cette protection. Définir explicitement open lié à false la contourne. La suppression de Source est un démontage. Les résultats/erreurs invalides maintiennent la fenêtre ouverte avec un diagnostic. Les demandes de fermeture en attente dupliquées sont fusionnées et l'achèvement obsolète après fermeture/suppression est ignoré. Escape et X respectent closable.

Essayez le déplacement/redimensionnement au clavier à l'aide du titre/poignée et des flèches, la restauration du focus, l'acheminement Save vers chaque frame, le rejet de fermeture, plusieurs fenêtres et l'édition en arrière-plan. Un modal natif est local à son document ; il ne bloque pas une iframe contenue. Maximize est optionnel sur les deux composants (`maximizable=True`); `maximized` defaults à false et supporte la liaison bidirectionnelle. □ remplit la fenêtre d'affichage du document, ❐ restaure la géométrie normale (limitée si la fenêtre d'affichage a rétréci). La maximisation suspend le déplacement et le redimensionnement sans modifier leurs paramètres créés. La réduction est indépendante : une fenêtre maximisée réduite se déploie à la taille de la fenêtre d'affichage. La dialog reste dans la même session modale lors de ces transitions ; floating reste non-modal. La fermeture/réouverture conserve l'état et le contenu. Les liaisons de géométrie continuent de décrire le rectangle normal, pas la fenêtre d'affichage maximisée. La désactivation de maximizable restaure la taille normale. La géométrie persistante lors des rechargements et la maturité stable restent en dehors de cet essai.

## Lire la composition

Les deux fenêtres appellent `contents` pour construire leur cadre. Ouvrez chacun et essayez les contrôles d'arrière-plan : la modalité est la différence délibérée. Puis déplacez, redimensionnez, réduisez et agrandissez ; fermer et rouvrir doit conserver les Data de la page.

## Étiquettes de champ

`lbl` déclare l'étiquette visible et l'associe à l'entrée via la labelbox partagée. Aucune étiquette HTML distincte ou nom ARIA répété n'est nécessaire.
