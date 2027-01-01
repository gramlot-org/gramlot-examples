# Une page complète pilotée par Data

**Essayez:** Modifiez les contrôles liés de la page et suivez les valeurs répétées dans la page complète. Comparez cette version en direct avec la page statique antérieure.

La page d'événement de **Une page complète** suit maintenant les données partagées. Changez une valeur et voyez-la se mettre à jour à plusieurs endroits. Vous apprenez à rendre une page existante interactive tout en conservant sa structure.

**Utilise:** Source, Data, pointeurs et liaison native. Aucun appel de point de terminaison.

<details>
<summary>Plus de détails</summary>

**Objectif:** Revisitez la page d'événement avec des données partagées pilotant plusieurs destinations.

**Avant cette leçon:** [e12 · Page complète](../00-html_svg/04-page_composition/03-complete_page.md), [b05 · Case à cocher et bouton radio](02-editing/02-checkbox_radio.md), [b06 · Style et visibilité](03-presentation/01-style_and_visibility.md), [b10 · Formes SVG avec liaison](03-presentation/03-svg_shapes.md).

## Lisez la page

Le `event` L'enregistrement Data pilote le titre, la visibilité du conférencier, la sélection de la carte et la FAQ. `html_main`, stocké dans `main_content`, est le repère HTML.

```python
header.h1("^.title", id="title")
header.textbox(lbl="Event title", value="^.title", live=True, id="title-field")
# In the hero:
hero.p("^.title")
```

Un indicateur de conférencier contrôle la ligne de l'horaire et la carte du conférencier. La session commune n'a pas de pointeur de visibilité et reste visible. Les booléens radio contrôlent les anneaux de la carte; les deux divulgations FAQ se lient `open` à un indicateur.

Python crée Source sur le serveur; son homologue JavaScript la crée sur Node/Bun ou dans un Worker autonome. Les liaisons, les actions et toute logique s'exécutent dans le navigateur; les chaînes Python contenant du JavaScript ne sont pas exécutées par Python.

## Essayez et prédisez le résultat

1. Modifiez Titre de l'événement: le titre et le texte du héros changent ensemble.
2. Décochez Sessions de Theo: sa ligne solitaire et sa carte deviennent invisibles tout en conservant l'espace; la session commune reste.
3. Choisissez Salle: son anneau apparaît et celui de Studio disparaît. Cochez Ouvrir toutes les réponses: les deux réponses de la FAQ s'ouvrent.

## Changez-le et vérifiez par vous-même

En `04-complete_page_data.tytx`, changez `event.title` et définissez `event.show.theo` à false.

**Réponse:** les deux destinations de titre obtiennent la nouvelle valeur et les deux destinations de Theo commencent invisibles. Vous changez les données initiales une fois pour chaque concept, pas chaque nœud Source affecté.

## Le même exemple à travers les étapes

**e12 antérieur:** l'horaire, les cartes et la FAQ sont statiques, et la carte n'a pas de sélection.

**Plus tard 0.2.0:** `visible="^.show.theo"` peut être réutilisé pour les deux destinations de Theo; `open="^.faq_open"` contrôle les deux réponses. Un ensemble de pointeurs déclaratifs remplace les routines de mise à jour distinctes par destination. Le titre est délibérément réutilisé dans le héros, dont la description statique antérieure différait. La page omet également la section Highlights antérieure: c'est une variation pédagogique, pas une réécriture pixel-identique.

## Limites et prochaine étape

La carte n'a pas de service de routage. Basculer manuellement une divulgation native n'est pas déclaré comme une réécriture vers `.faq_open`; la case à cocher partagée est la démonstration du contrôle d'état. Aucune sauvegarde serveur ni réservation n'est effectuée.

Continuer avec [c01 · Formula](../03-controllers/01-logic/01-formula.md). Le [guide de liaison de données](https://gramlot.readthedocs.io/en/latest/docs/public/097-data-binding.html#gc-095-070) explique le contrat complet.

**Exemple de données:** `04-complete_page_data.tytx` fournit le Bag initial en Python et JavaScript. Les valeurs par défaut de l'interface initialisent l'état de l'interface utilisateur ; les liaisons gèrent les modifications ultérieures.

</details>
