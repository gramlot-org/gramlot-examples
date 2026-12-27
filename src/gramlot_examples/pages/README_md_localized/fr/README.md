# Exemples Gramlot

Apprenez le framework actuel en construisant un concept à la fois : Source, Data, HTML/SVG, composants d'entrée, liaison de données, comportement et conteneurs. L'ordre des leçons suit les prérequis d'apprentissage, non la chronologie de publication.

## Un parcours à travers les leçons

| Sujet | Commencer ici |
| --- | --- |
| [HTML et SVG](00-html_svg/README.md) | Balises HTML et SVG, déclarées via Source. |
| [Champs et widgets d'entrée](01-inputs/README.md) | Champs enrichis, valeurs typées et validation partagée. |
| [Données et liaisons](02-binding/README.md) | Chemins, valeurs par défaut et réactives. |
| [Logique, actions et événements](03-controllers/README.md) | Formules, logique et événements. |
| [RPC et échange de données](04-rpc/README.md) | Appels serveur, Source distant et Data paresseux. |
| [Conteneurs et mise en page](05-containers/README.md) | Régions, onglets, fenêtres et espaces de travail de barre. |
| [Menus et barres d'outils](05-menus/README.md) | Une hiérarchie de commandes, plusieurs présentations. |
| [Grille](05-grid/README.md) | Exemples de grille Bag progressifs, des colonnes de base à une FrameGrid complète. |
| [Éditeurs de documents et de code](06-editors/README.md) | Contenu de document, édition et aperçus. |
| [Outils](07-tools/README.md) | Inspectez et composez Source ; Python ajoute un exemple d'IDE. |
| [Grouplets](09-grouplets/README.md) | Fragments distants, instances séparées et contenu imbriqué. |
| [Composition et réutilisation](08-composition/README.md) | Réutilisez de petits assistants sous différents chemins de données. |
| [Temps réel](10-realtime/README.md) | Exemples de streaming et analyse de microphone dans Data et graphiques (une démo, listée sous Temps réel, serveur et démos IA). |

La navigation groupe ces sujets à sa racine : Fondamentaux, Champs et entrées, Données, logique et RPC, Conteneurs et mise en page, Icônes et barres d'outils, Grille, Graphiques, Éditeurs et outils, Composition, puis les démos.

Chaque leçon indique ce qu'il faut observer et fournit la source Python et JavaScript complète. Commencez avec son petit exemple, modifiez une valeur, puis comparez le résultat visible avec Source et Data. Le même concept peut réapparaître dans une composition plus riche.

## Exécuter un exemple ici

Lisez la leçon, puis utilisez son terrain de jeu Gramlot intégré. Ouvrez-le dans un onglet séparé pour un espace de travail plus large. Le bouton Inspector expose ses Data et Source. La construction de la documentation exporte des modules JavaScript Page/Logic réels via l'exportateur sans serveur standard ; elle n'exécute pas de serveur web Python à l'intérieur de Read the Docs. Sa source Python montre les déclarations de création équivalentes.

Utilisez la galerie Python locale pour les points de terminaison Python, les fonctionnalités du système de fichiers et les exemples qui nécessitent un hôte Python actif. Un Worker de navigateur peut exécuter ses propres gestionnaires JavaScript exportés ; il ne fournit pas de magasin secret ni de connexion à une base de données.

## Utiliser la galerie

Choisissez une leçon dans l'arborescence de navigation. **Exemple** affiche la page en cours d'exécution ;
**Description** décrit ce que vous devez essayer. **Code** affiche la source de création. Faites glisser son étiquette d'onglet hors de la bande pour lire la source dans une fenêtre flottante. Dans **Paramètres → Apparence → Style**, comparez Standard, Blueprint et Pillow. La modification du thème de base préserve les données que vous avez saisies.

La fermeture d'une région ou la modification d'onglets préserve les contrôles selon le contrat du conteneur propriétaire. La sémantique Enregistrer/Annuler de l'application reste la logique de l'application.

## Rechercher un composant ou étendre le framework

Consultez la [liste de contrôle de couverture des fonctionnalités](../../../docs/035-feature-coverage.md) pour savoir ce que les leçons enseignent, ce qui est uniquement utilisé et ce qui manque encore. La présence dans le catalogue ne prouve pas qu'un exemple est simple ou complètement testé.

- [Référence des widgets et paramètres](https://gramlot.readthedocs.io/en/latest/docs/public/345-widget-reference.html): déclarations, valeurs par défaut, liaisons et collections.
- [Composants et collections](https://gramlot.readthedocs.io/en/latest/docs/public/340-components-and-collections-guide.html): définitions JS, descripteurs Python générés, ressources et remplacements.
- [Menus, barres d'outils, cadres et fenêtres](https://gramlot.readthedocs.io/en/latest/docs/public/350-menus-toolbars-and-windows.html): commandes partagées et composition de fenêtres.
- [Thèmes et CSS](https://gramlot.readthedocs.io/en/latest/docs/public/096-themes-and-css.html): densité, palette, étiquettes et jetons partagés.

Utilisez des packages principaux, d'exemples et d'hôte correspondants lors de la comparaison d'une installation locale avec ce manuel. Les enregistrements techniques historiques ne sont pas le chemin d'apprentissage.

## Installation et utilisation

Le [manuel du serveur Python](https://gramlot-py-server.readthedocs.io/en/latest/)
et le [manuel du serveur JavaScript](https://gramlot-js-server.readthedocs.io/en/latest/)
traitent de l'installation et du démarrage. Ce package fournit les pages, la galerie et le catalogue, et dépend du cœur Gramlot ; il ne contient pas de serveur web.

Chaque leçon courante a `.py`, `.js` et `.md` fichiers et optionnel `.css`. Les modules JavaScript exportent Page et Logic ; les pages Python réutilisent la Logic du navigateur. Les points de terminaison, les fragments distants et les méthodes nommées suivent les contrats Gramlot partagés.

## Limites actuelles de l'enseignement

Les exemples sont des outils d'apprentissage, non des applications métier complètes. Ils ne fournissent pas de politique de connexion, de persistance de base de données ou de framework enregistrement/formulaire. Vérifiez les exigences de point d'accès de la leçon et l'environnement sélectionné. Les exemples JavaScript intégrés nécessitent également une CSP compatible ; un déploiement avec Logic nommée uniquement doit utiliser Logic nommée plutôt que d'activer simplement l'exécution intégrée.
