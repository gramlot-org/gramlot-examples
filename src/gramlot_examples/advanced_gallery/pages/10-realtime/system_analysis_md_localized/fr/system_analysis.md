# Moniteur système

> **Ce que vous apprenez**
>
> Un petit serveur émet une impulsion à intervalle régulier dans Data. Un dataController normal visite
> un gestionnaire dans une liste circulaire fixe. Le gestionnaire retourne un Bag ; le contrôleur
> écrit le résultat dans Data et les liaisons WebSocket mettent à jour les vues.

## Essayez

Avec Node ou Bun, cet exemple nécessite le paquet facultatif `systeminformation`. Installez-le sur le serveur avec `npm install systeminformation@latest` ou `bun add systeminformation@latest`, puis redémarrez la galerie. Le paquet se charge uniquement à la première mesure. S’il manque, la page indique comment l’installer.

Les cœurs CPU, la mémoire, les processus et l'activité réseau s'ouvrent. Déplacez, redimensionnez ou agrandissez leurs fenêtres. **Ajouter un panneau** ouvre les autres vues. **Arrêter** désactive les lectures ; **Lecture** les active à nouveau. Fermez une fenêtre pour arrêter ses lectures sauf si une autre fenêtre ouverte nécessite le même gestionnaire.

Chaque fenêtre utilise `constrainTo` avec la référence Source de l'espace de travail sous les contrôles. Les pourcentages font référence à l'espace de travail, donc les quatre premiers panneaux partagent l'espace disponible et en agrandir un laisse les contrôles d'échantillonnage accessibles.

**Cocher tous les** est l'intervalle entre les positions de la liste, pas une analyse complète. La liste est construite une fois et n'est jamais raccourcie quand les panneaux se ferment. Chaque tick avance une position, y compris les positions ignorées ; après la dernière, elle retourne à la première. Un panneau inactif ne provoque pas l'exécution du gestionnaire suivant dans le même tick.

## Lisez les trois classes

`Page`, `PageStore` et `PsutilHandler` apparaissent consécutivement dans ce module. Il n'y a pas de collecteur séparé caché du volet Code.

- `Page` compose des volets flottants partagés, des graphiques, des grilles et la barre d'outils. Son
  `readings` mappage déclare quelles familles de mesure chaque panneau nécessite.
- `PageStore.main()` construit la liste unique des gestionnaires et déclare le contrôleur
  observant `clock.tick`. `clock.index` enregistre la position suivante dans Data.
- `PsutilHandler` fournit les `psutil_*` méthodes. Chaque méthode collecte une famille
  et retourne un nouveau Bag. Elle n'écrit pas dans le Data de la page.

## Suivre un tick

```text
example's asyncio interval → clock.tick → dataController
  → next position in the circular list
  → running and a related panel open?
  → handler returns Bag → controller updates metrics
  → WebSocket deltas → chartView / frameGrid
```

L'intervalle est la tâche de `on_startup`, le hook de `PageStore` pour un travail qui dure aussi longtemps que la page. Le serveur démarre la tâche sur sa boucle d'événements après
`main(root)`. Le serveur annule la tâche quand la page se ferme.
`asyncio.sleep()` donne à la boucle d'événements du temps entre les ticks. Le contrôleur ordinaire s'exécute de manière synchrone quand `clock.tick` change. Il n'y a pas de `_timing` support ou service de minuteur dans le cœur ou l'intégration serveur, et aucune interrogation du navigateur ou accusé de réception d'échantillon.

La tâche écrit Data avec `await self.run_sync(...)`. Le serveur exécute cette fonction sur le même chemin et sous le même verrou que les contrôleurs et les modifications de liaison. Ainsi le minuteur et une liaison ne modifient jamais le Data de la page en même temps.

La tâche a besoin d'une boucle d'événements qui dépasse la durée de vie de la requête. Uvicorn et Kajenn ont cette boucle. Flask et Django refusent d'ouvrir cette leçon, avec l'erreur « PageStore.on_startup a besoin d'une boucle d'événements qui dépasse la durée de vie de la requête ».

`control` contient l'état en cours, l'intervalle, la fenêtre d'historique, la limite de processus et l'état du panneau.
`metrics` contient les lignes résultantes et l'état. `clock` contient l'impulsion et le curseur. Un lecteur défaillant écrit `error` et définit l'exécution sur false. La lecture reprend la boucle. Un lecteur de débit ignoré supprime sa ligne de base pour que la réouverture ne réutilise pas un intervalle obsolète.

## Bags et bindings

Le navigateur utilise `datapath='monitor'` et les bindings relatifs. Les Bags de graphique/grille vides existent avant le premier instantané asynchrone du serveur car les grilles ont besoin de leur store lors du rattachement. Les modifications de Data ultérieures arrivent par `dataBinder`.

Le contrôleur applique uniquement la famille renvoyée. Les points d'historique sont ajoutés et élagués, plutôt que de remplacer toutes les métriques. La lecture de capacité disque lit un montage par tick d'utilisation, en conservant les autres montages ; un tick de liste de partitions supprime les montages disparus. Les lecteurs partagés se produisent une seule fois dans la boucle même si deux panneaux les utilisent.

## Comprendre les mesures

Une famille peut impliquer plusieurs appels du système d'exploitation : `process_iter` analyse tous les processus et est plus coûteux qu'une lecture mémoire. La boucle cède entre les ticks, mais ne peut pas interrompre une lecture psutil synchrone. Les taux CPU et E/S utilisent le temps écoulé monotone de chaque famille ; les premières lectures et les compteurs réinitialisés sont inconnus, pas des zéros faux. Les lignes de base du CPU du processus utilisent le PID plus l'heure de création. Le CPU du processus à 100 % signifie un cœur.

Les historiques conservent 1, 5 ou 15 minutes, plafonné à 1 801 points par série. La RAM et l'échange sont lus séparément, donc leur graphique combine les dernières valeurs disponibles. La RAM est
`total - available`; la RSS du processus peut compter les pages partagées à plusieurs reprises. Les totaux réseau incluent la boucle locale. Les capacités de montage ne sont pas additionnées. Les connexions globales ne sont pas lues.

## Exécuter localement

Installer `gramlot-examples[system-monitor]` et utiliser le lanceur local de moniteur Python avec WebSocket activé. La page s'exécute sur les serveurs Uvicorn et Kajenn. Elle mesure la machine du serveur, pas le navigateur. Le temps de collecte exclut le transport et le rendu. Fermez la page pour annuler son intervalle.
