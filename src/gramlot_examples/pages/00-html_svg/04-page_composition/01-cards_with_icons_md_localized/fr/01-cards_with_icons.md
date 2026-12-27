# Cartes avec icônes

**Essayez** — Supprimez la carte du milieu avec ×. Vérifiez que les première et dernière cartes conservent leurs titres et icônes.

Trois cartes, chacune avec une icône SVG. Vous apprenez à combiner texte et dessins. Les boutons × ajoutent une étape ultérieure : supprimer une carte de Source la supprime également de l'écran. Revenez aux boutons après **Événements**.

**Utilise** — Source, HTML, SVG et un gestionnaire de clic du navigateur.

<details>
<summary>Plus de détails</summary>

**Objectif:** Supprimer une branche Source et laisser Gramlot supprimer le DOM correspondant.

**Avant cette leçon:** [e09 · Composition SVG](../03-svg/02-svg_composition.md), [c07 · Événements](../../03-controllers/03-events/01-events.md). 

## Lisez la page

Chaque bouton × est un enfant direct de sa carte. Dans le gestionnaire de clic, `this.parentNode` est le nœud Source de la carte. Appeler `card.parentBag.popNode(card.label)` supprime cette carte et son SVG, où que le groupe soit monté.

Les étiquettes `structure`, `drawing` et `reading` identifient des frères dans le même Bag Source. Un `nodeId` identifie un nœud Source sur toute la page. HTML `id` identifie un élément DOM.

Python construit Source sur le serveur ; son homologue JavaScript le construit sur Node/Bun ou dans un Worker autonome. Les liaisons, les actions et toute Logique s'exécutent dans le navigateur ; les chaînes Python contenant du JavaScript ne sont pas exécutées par Python.

## Essayez et prédisez le résultat

1. Cliquez sur × sur Dessin. Cette carte disparaît exactement et les deux autres restent.
2. Supprimez les autres, puis rechargez : tous les trois reviennent car l'hôte reconstruit la Source initiale.

## Modifiez-le et vérifiez

Ajoutez un quatrième tuple à `CARDS` et une branche correspondante dans `icon`. Donnez au tuple une nouvelle étiquette Source, puis rechargez et supprimez-le.

**Réponse:** quatre cartes apparaissent et la suppression cible toujours une seule étiquette. Réutiliser l'étiquette d'une autre carte ne lui donnerait pas une identité stable indépendante.

## Le même exemple sur les étapes

À l'étape ultérieure de liaison, b08 et c08 enveloppent les opérations Source connexes dans une Logique nommée et les combinent avec des Données. Pour les valeurs qui ne modifient que la géométrie/texte, b07 remplace les écritures Source répétées par des pointeurs ; supprimer la structure utilise toujours les opérations Source.

## Limites et étape suivante

Les modifications sont locales, non persistées ni synchronisées avec un serveur. Les cartes sont Source uniquement ; la déclaration de bouton est une couche de comportement en ligne ultérieure. La Logique compagne installée est vide ici.

Continuez avec [e11 · Rapport statique](02-static_report.md). Le [guide de rédaction](https://gramlot.readthedocs.io/en/latest/docs/public/095-writing-pages.html) explique le contrat en détail.

</details>
