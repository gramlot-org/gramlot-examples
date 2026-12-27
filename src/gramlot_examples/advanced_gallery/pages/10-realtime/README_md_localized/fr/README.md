# Moniteur système

Le moniteur système est le **Temps réel** de la famille de la galerie Avancée :
`advanced_gallery/pages/10-realtime`. Il s'agit d'une leçon de développement. Elle nécessite des checkouts de développement connectés de Gramlot, gramlot-examples et gramlot-py-server avec la collection de graphiques. À partir du checkout du serveur Python :

```sh
python -m pip install -e '.[system-monitor]'
python -m gramlot_py_server.gallery.base.system_monitor --gallery --port 8905
```

Dans la galerie, ouvrez **Moniteur système**. Les onglets affichent le tableau de bord opérationnel, une explication guidée et sa source Python.
**Ondes sinusoïdales en continu** et **Analyse du microphone** se trouvent dans la galerie de base (`pages/10-realtime`) : ils ne nécessitent que le navigateur. Cet hôte optionnel se lie uniquement à localhost. Lisez [la leçon](system_analysis.md); ensuite `Page.main()` pour la composition. Le même module de page inclut `PageStore`; qui possède la limite contrôle/métriques, et `PsutilHandler`; qui retourne un Bag pour que le contrôleur l'applique à Data. Une liste circulaire fixe visite un gestionnaire par tick, lisant uniquement lors de l'exécution et si un panneau associé est ouvert.

Pour le tableau de bord autonome :

```sh
python -m gramlot_py_server.gallery.base.system_monitor --port 8904
```

- `/`: panneaux mobiles avec barres par cœur, beignets RAM/Swap, grille de processus,
  historique, activité/capacité disque et interfaces. **Ajouter panneau → Mémoire du processus**
  affiche des barres RSS horizontales (10, 20, 50 ou tous les processus). La grille de processus reste
  complète; les grilles offrent une recherche partagée et des filtres de colonnes. La page utilise une barre d'outils de menu standard avec des icônes Play/Stop SVG. L'exemple possède un petit intervalle asyncio ; une impulsion Data active un contrôleur PageStore ordinaire. Aucune API de minuteur n'est ajoutée au cœur ou au serveur. Chaque page possède son historique et ses lignes de base CPU. Les premiers débits inconnus restent manquants. Les sommes réseau incluent la boucle locale. L'énumération des connexions est intentionnellement supprimée.

RAM utilise le total moins la disponibilité. Le RSS du processus peut compter les pages partagées plus d'une fois. Les volumes sont affichés séparément, non sommés. Le temps de collecte exclut le transport et l'affichage. Il s'agit d'un tableau de bord pédagogique, non d'un agent de surveillance de production.
