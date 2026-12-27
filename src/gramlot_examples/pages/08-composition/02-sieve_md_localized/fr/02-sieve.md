# Crible d'Ératosthène

**Essayez:** Appuyez sur Étape pour découvrir 2, puis à nouveau pour barrer 4. Démarrer exécute la même opération ; Pause préserve la progression et Réinitialiser restaure la grille tout en conservant la vitesse choisie.

Cet exemple d'apprentissage trouve les 25 nombres premiers de 1 à 100. Il démarre **en pause**.
La limite est volontairement fixe pour que la page puisse construire ses 100 cellules avec une boucle ; la leçon porte sur l'état réactif et le timing, non sur la construction dynamique de grille.

## Essayez

1. Appuyez sur **Étape**: 2 devient premier. Appuyez à nouveau : 4 devient composé.
2. Appuyez sur **Démarrer**. La cellule encadrée et le message expliquent l'opération actuelle.
3. Modifiez **Secondes par étape**: un intervalle plus petit joue plus vite.
4. Appuyez sur **Pause**: couleurs, la position actuelle et les compteurs restent où ils sont.
5. Utilisez **Étape** pour avancer d'une opération, ou **Démarrer** pour reprendre.
6. Appuyez sur **Réinitialiser**, y compris pendant l'exécution : la lecture s'arrête, 1 est exclu, et
   toutes les autres cellules reviennent à leur état initial. La vitesse choisie est préservée.

Démarrer et Étape sont désactivés pendant la lecture et après l'achèvement. Pause est activée uniquement pendant la lecture. Réinitialiser est toujours disponible. Une légende, des composés barrés, un encadré de cellule actuelle et le message explicatif complètent les couleurs.

## Minuteur → Bag de données → liaisons → état visible

La déclaration Python contient l'intégralité du mécanisme de programmation :

```python
main_content.dataFormula(
    ".interval", "running ? delay : 0",
    running="^.running", delay="^.delay", _init=True)
main_content.dataController(func="step", _timing="^.interval")
```

`_timing` est en **secondes**. Une valeur positive programme les appels du contrôleur répétés ; zéro les arrête. Démarrer définit `.running` à vrai ; Pause le définit à faux. La formule combine ces valeurs et le `.delay` choisi dans l'intervalle du contrôleur. Modifier cet intervalle redémarre la minuterie. Les minuteurs du navigateur programment des étapes discrètes, non des images temps réel précises ; un onglet occupé ou en arrière-plan peut les retarder.

À la fois la minuterie et le bouton Étape nomment **la même `Logic.step(node)` méthode**.
L'algorithme n'a pas besoin de savoir si une personne ou la minuterie l'a appelé. Le bouton Étape manuel est désactivé pendant la lecture, conservant une seule source de progression.

Une opération d'algorithme écrit une classification dans les données :

```javascript
node.SET(`.cells.n${multiple}`, 'composite');
```

Chaque cellule a été créée une fois, avec une classe liée à cette valeur :

```python
grid.span(str(number),
          class_=f"^.cells.n{number}:sieve-cell sieve-{{}}")
```

Quand `sieve.cells.n4` devient `composite`, la liaison produit les classes
`sieve-cell sieve-composite`. CSS fournit l'apparence. Une autre liaison sur
`aria_current` encadre le nombre en cours de traitement. **Aucune requête DOM, remplacement de cellule, repeint manuel ou boucle d'animation CSS n'est impliqué.** L'animation apparente est une séquence de réactions visibles aux modifications du Data Bag.

Le framework possède le minuteur du contrôleur et le supprime avec son nœud Source. L'exemple ne crée pas d' `setInterval` ni de mécanisme de nettoyage.

## L'algorithme et son état

`reset()` crée un nouveau Bag de classifications de cellules. C'est un état d'algorithme dérivé, non des données d'échantillon serveur, il est donc initialisé par l'opération de réinitialisation nommée. L'état est explicite :

| Data | Signification |
| --- | --- |
| `cells.n1` … `cells.n100` | `pending`, `prime`, `composite`, ou `excluded` pour 1 |
| `prime` | Nombre premier dont les multiples sont visités ; 0 avant la première étape |
| `multiple` | Multiple suivant à rayer |
| `current` | Cellule encadrée dans la grille ; 0 si aucune |
| `count`, `steps` | Nombres premiers découverts et opérations d'algorithme terminées |
| `running`, `done` | État de lecture et d'accomplissement |
| `delay`, `interval` | Vitesse choisie et intervalle de minuteur effectif |
| `message` | Explication de l'opération la plus récente |

`step()` marque soit un multiple, soit trouve le nombre en attente suivant et le marque comme premier. Les multiples commencent au carré du nombre premier : les plus petits ont déjà un facteur premier plus petit. Certains nombres composés sont rencontrés à nouveau par des nombres premiers ultérieurs ; c'est inoffensif, et l'encadré/message affichent toujours l'opération. Les nombres premiers dont les carrés dépassent 100 ne nécessitent aucune autre biffure. L'accomplissement arrête le minuteur automatiquement.

## Lire et réutiliser le code

La Page Python sépare `controls()`, `grid()` et `explanation()`. La Page JavaScript correspondante déclare une Source équivalente. La **même classe Logic du navigateur** sert les deux versions : `reset`, `start`, `pause`, et `step` sont affichés dans la source JS ci-dessous. Il n'y a pas d'implémentation Python cachée de l'algorithme et aucun appel serveur par tic.

Tous les chemins Data sont relatifs au `sieve` contexte. Les contrôles et la grille illustrent la même composition basée sur le contexte que Color Maker. Pour les instances côte à côte, supprimez également ou paramétrez les IDs de bouton explicites de l'exemple ; la relocalisation de Data seule ne rend pas les IDs HTML fixes uniques.
