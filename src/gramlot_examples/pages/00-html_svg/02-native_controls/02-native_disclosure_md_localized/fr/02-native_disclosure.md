# Divulgation et progression

**Essayez ceci:** Ouvrez et fermez chaque question. La barre de progression et le compteur affichent des valeurs d'exemple fixes ; l'ouverture d'une question ne démarre pas une tâche.

Détails extensibles, une barre de progression et un compteur. Vous apprenez à déclarer des contrôles dont le comportement de base est déjà fourni par le navigateur.

**Utilisations:** Source et HTML/SVG natif. Aucune liaison de données.

<details>
<summary>Plus de détails</summary>

**Objectif:** Reconnaître le comportement fourni par HTML natif plutôt que par le code de l'application.

**Avant cette leçon:** [e03 · Listes](../01-html_basics/03-lists.md), [e04 · Page sémantique](../01-html_basics/04-semantic_page.md). 

## Lisez la page

Chaque `details` contient une `summary` et un paragraphe de réponse. Le navigateur bascule la divulgation. `progress(value=70, max=100)` et `meter(value=8, max=10)` sont des mesures fixes, avec des étiquettes explicites.

Python construit Source sur le serveur ; son homologue JavaScript le construit sur Node/Bun ou dans un Worker autonome. Les liaisons, les actions et toute logique s'exécutent dans le navigateur ; les chaînes Python contenant du JavaScript ne sont pas exécutées par Python.

## Essayez et prédisez le résultat

1. Ouvrez et fermez « Qu'est-ce que Source ? ». La réponse change de visibilité sans contrôleur rédigé.
2. Attendez : la préparation reste à 70 % et la qualité reste à 8 sur 10.

## Modifiez-le et vérifiez vous-même

Ajoutez une autre question/réponse au tuple et changez la valeur de progression à 80 **et** son étiquette à « Préparation : 80 % ».

**Réponse:** une autre divulgation et une barre à 80 % apparaissent après rechargement. La mise à jour de la seule barre laisserait une étiquette trompeuse ; cette étape n'a pas de liaison pour les garder synchronisées.

## Le même exemple à travers les étapes

Plus tard, b11 revisits la FAQ avec `open="^.faq_open"`: une case à cocher liée contrôle les deux divulgations. Le cadre projette cette une valeur à chaque déclaration ; aucune liste d'opérations d'ouverture/fermeture manuelles n'est nécessaire.

## Limites et étape suivante

Aucune tâche en direct ou progression en arrière-plan n'est mesurée. La divulgation native n'est pas une liaison de données.

Continuer avec [e08 · Formes SVG](../03-svg/01-svg_shapes.md). La [référence de création](https://gramlot.readthedocs.io/en/latest/docs/public/095-writing-pages.html) explique le contrat complet.

</details>
