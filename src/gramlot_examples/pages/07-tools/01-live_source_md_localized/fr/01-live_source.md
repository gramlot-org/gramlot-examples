# Terrain de jeu Source en direct

**Essayez ceci** — Ajoutez un élément de liste, modifiez le titre et supprimez l'animation. Observez comment l'arborescence Source et la page rendue changent ensemble.

Un terrain de jeu pour ajouter, supprimer et modifier des parties d'une page en cours d'exécution, incluant une petite animation SVG. Vous apprenez comment les modifications de Source affectent l'écran et comment un contrôleur avec `_timing` pilote une animation qui s'arrête avec sa section. Essayez ceci après **Événements** et **Cycle de vie**.

**Utilise** — Source en direct, actions de menu et un contrôleur programmé avec logique partagée du navigateur. Aucune liaison de données.

<details>
<summary>Plus de détails</summary>

**Objectif:** Séparez les modifications Source en direct de la réactivité des données et permettez à un contrôleur de posséder un minuteur.

**Avant cette leçon:** [e10 · Cartes avec icônes](../00-html_svg/04-page_composition/01-cards_with_icons.md), [c07 · Événements](../03-controllers/03-events/01-events.md). 

## Lire la page

En Python et JavaScript, chaque action de menu reçoit directement son nœud Source cible. Par exemple, `items` identifie la liste au sein de cette instance de la leçon. `this.builder.wrapSource(items).li(...)` ajoute un enfant. Le Bag de la liste, `items.value`prend en charge `popNode` et `clear`. Les autres actions mettent à jour le titre avec `setValue`, modifient le cercle avec `setAttr` et suppriment la section de mouvement de son Bag parent.

Le `animate` contrôleur et la scène SVG partagent une section parent. Le contrôleur trouve `scene.ball` dans le Bag Source de cette section et met à jour son `cx` toutes les 50 ms. La suppression de la section dispose le contrôleur et son minuteur. Python et JavaScript partagent la même logique du navigateur.

Python construit Source sur le serveur ; son équivalent JavaScript le construit sur Node/Bun ou dans un Worker autonome. Les liaisons, les actions et toute logique s'exécutent dans le navigateur ; les chaînes Python contenant du JavaScript ne sont pas exécutées par Python.

## Essayez et prédisez le résultat

1. Commencez avec deux éléments de liste. Ajoutez-en un : attendez trois. Supprimez le dernier : attendez deux. Effacez la liste : attendez aucun.
2. Modifiez le titre : il devient « Source est vivante ! ». Modifiez la couleur de la balle pendant qu'elle bouge.
3. Supprimez l'animation : la section de mouvement entière disparaît et son contrôleur s'arrête avec elle. Le rechargement restaure la liste originale et l'animation.

## Modifiez-le et vérifiez vous-même

Changez `_timing` du `animate` contrôleur de 0,05 à 0,1 secondes.

**Réponse:** les mises à jour se produisent environ deux fois moins souvent ; la position dépend toujours du temps écoulé, donc le mouvement devient moins fluide, non à demi-vitesse. La suppression de la section arrête toujours le minuteur, sans code de nettoyage.

## Le même exemple dans les étapes

Dans **0.2.0**, [b07 · SVG lié](../02-binding/03-presentation/02-bound_svg.md) rend la géométrie conforme aux données (`r="^.radius"`), tandis que c02 fournit un minutage déclaratif pour un contrôleur. Cette leçon utilise déjà `_timing` pour la tâche répétée : le fournisseur possède le minuteur et son nettoyage, donc la page n'a pas de code de minuteur, de configuration ou de nettoyage. L'animation écrit toujours les attributs Source ; ce n'est pas une liaison de données.

## Limites et prochaine étape

Ce pont avancé utilise un `_timing` contrôleur et des actions en ligne, donc ce n'est pas un instantané exécutable pur 0.1.x, et les actions en ligne nécessitent le profil CSP permissif. Aucune persistance de données ou synchronisation serveur n'est présente.

Continuer avec [b01 · Pointeurs](../02-binding/01-paths_and_updates/01-pointers.md). Consulter aussi le [guide de liaison de données](https://gramlot.readthedocs.io/en/latest/docs/public/097-data-binding.html#gc-095-055) qui explique le contrat complet.

</details>
