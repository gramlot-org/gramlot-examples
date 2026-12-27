# Créez une page d'événement complète

**Essayez ceci:** Utilisez la navigation de la page, inspectez le programme et ouvrez une question. Cette page statique complète combine les petites techniques HTML et SVG des leçons précédentes.

Une page d'événement complète qui combine les éléments HTML et SVG de cette section. Vous apprenez à organiser une plus grande page en petites méthodes de construction. Plus tard, **Page complète avec binding** rend la même page conforme aux données partagées.

**Utilise:** Source et HTML/SVG natif. Pas de binding de données.

<details>
<summary>Plus de détails</summary>

**Objectif:** Assembler une page statique complète à partir de sections Source déjà comprises.

**Avant cette leçon:** [e04 · Page sémantique](../01-html_basics/04-semantic_page.md), [e07 · Divulgation native](../02-native_controls/02-native_disclosure.md), [e09 · Composition SVG](../03-svg/02-svg_composition.md), [e11 · Rapport statique](02-static_report.md). 

## Lire la page

`main` appelle des assistants pour l'en-tête, le héros, les points forts, le programme, les conférenciers, la carte et la FAQ. Le programme et les cartes de conférenciers lisent les tuples locaux. Les liens d'ancrage natifs connectent la navigation aux ID de section ; la carte est une illustration SVG.

Python construit Source sur le serveur ; son équivalent JavaScript le construit sur Node/Bun ou dans un Worker autonome. Les bindings, actions et logique s'exécutent dans le navigateur ; les chaînes Python contenant du JavaScript ne sont pas exécutées par Python.

## Essayez-le et prédisez le résultat

1. Suivez le programme et comptez trois sessions ; Conférenciers affiche Mira et Theo.
2. Ouvrez la FAQ sur la carte : elle indique que la carte n'est pas interactive. Il n'y a pas d'action de réservation.

## Modifiez-la et vérifiez-vous

Ajoutez un tuple de quatrième session, puis remplacez la légende du tableau de « Trois sessions courtes » par « Quatre sessions courtes ».

**Réponse:** quatre lignes apparaissent après le rechargement ; la légende nécessite sa propre édition car elle est littérale. Ajouter un conférencier à une session n'ajoute pas automatiquement une carte de conférencier : `SPEAKERS` est un ensemble de données distinct.

## Le même exemple à travers les étapes

Conservez cette page comme l'étape antérieure. Dans **0.2.0**, [b11 · Page complète avec binding](../../02-binding/04-complete_page.md) réexamine la page d'événement : un titre de données partagées pilote plusieurs textes, un drapeau de conférencier contrôle à la fois la ligne et la carte, et un drapeau de FAQ contrôle chaque réponse. Ces pointeurs partagés éliminent le code de mise à jour distinct pour chaque destination ; les nouveaux contrôles rendent la page suivante plus riche plutôt que universellement plus courte.

## Limites et prochaine étape

« Complète » signifie un exemple composé des fonctionnalités à ce stade, pas une application de réservation ou une couverture de toutes les API Gramlot.

Continuez avec [e13 · Aire de jeu Live Source](../../07-tools/01-live_source.md). Voir aussi [la référence de création](https://gramlot.readthedocs.io/en/latest/docs/public/095-writing-pages.html) explique le contrat complet.

</details>
