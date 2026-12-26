# Composition et réutilisation

Les pages Python sont du code Python ordinaire. Les méthodes, fonctions, imports et boucles vous permettent de construire une interface utile à partir de petits blocs lisibles. Les pages JavaScript utilisent le même modèle de composition avec des fonctions et des imports de modules. Ouvrez **Grouplets** pour explorer des groupes de widgets réutilisables.

Commencez par **Color Maker : un bloc, trois contextes**. Il construit un éditeur RGB trois fois, pour l'arrière-plan, le texte et l'ombre. Chaque instance reçoit un
`datapath`; le bloc lui-même ne connaît que les chemins relatifs tels que `^.red` et `.rgb`.

## Qu'est-ce qui rend un bloc réutilisable ?

- Passez le nœud Source parent à la fonction : il détermine où le bloc se trouve.
- Liez les valeurs locales avec des chemins relatifs : le parent détermine les Data qu'il utilise.
- Passez les différences visibles comme arguments, tels qu'un titre et des valeurs initiales.
- Évitez les identifiants DOM fixes et les chemins Data absolus à l'intérieur du bloc.

Des chemins de données différents donnent des valeurs indépendantes. Le même chemin de données partage délibérément les valeurs. Aucun des deux ne crée un nouveau type de widget ou ne nécessite d'enregistrement d'une collection. Une collection est nécessaire lorsque vous contribuez de nouveaux composants d'exécution, pas simplement pour réutiliser une fonction qui crée des nœuds Source existants.

## Déplacer une méthode dans un module

Extrayez `color_rgb(self, pane, title, rgb)` de Color Maker dans
`mywidgets.py`, supprimez `self`, et conservez son corps inchangé. Ensuite, utilisez du Python ordinaire :

```python
from gramlot import Page as BasePage
from mywidgets import color_rgb

class Page(BasePage):
    def main(self, root):
        for name in ("first", "second", "third"):
            color_rgb(root.section(datapath=name), name, (128, 128, 128))
```

`mywidgets` doit être importable dans l'environnement du serveur Python, comme tout autre module Python. C'est du code de projet, pas un module fourni par Gramlot. L'environnement inclut la `inputs` collection utilisée par cet assistant ; la page ne répète pas cette déclaration. Si vous réutilisez également l'apparence de Color Maker, incluez son CSS dans vos ressources de page.

En JavaScript, exportez la `colorRgb(pane, title, rgb)` fonction équivalente d'un module et importez-la dans le module Page. Conservez également ses dépendances de collection et CSS explicites. Aucune classe Logic personnalisée du navigateur n'est nécessaire : les curseurs existants, les liaisons, une dataFormula et l'action courte du bouton Random fournissent son comportement.

Dans Color Maker, la palette flottante possède la sélection et sa seule action Random. L'assistant RGB extrait n'a besoin d'aucune des deux : il reçoit toujours seulement son parent, le titre et les canaux initiaux. La page complète charge également `layout` pour `floatingPane`.

## Animer le même modèle réactif

**Crible d'Ératosthène** ajoute du temps au modèle : un minuteur de contrôleur appelle une étape d'algorithme, cette étape met à jour Data, et les liaisons modifient la grille. Manual Step et la lecture chronométrée appellent la même méthode. Start, Pause et Reset rendent cette séparation visible ; la leçon explique l'intervalle du minuteur et son cycle de vie.
