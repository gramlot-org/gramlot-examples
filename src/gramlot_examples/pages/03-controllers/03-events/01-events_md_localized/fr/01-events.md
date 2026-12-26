# Gérer les événements du navigateur et des composants

**Essayez ceci:** Cliquez sur une puce, tapez dans le champ et passez votre pointeur sur la zone. Les affichages visibles indiquent quel événement a atteint chaque nœud Source déclarant.

Les éléments déclarent comment ils réagissent aux événements du navigateur. Vous apprenez où un événement est traité et comment le nœud Source déclarant met à jour les données.

**Utilisations:** Données et gestionnaires d'événements intégrés. Les groupes d'événements nommés nécessitent l'hôte de ressources Kajenn séparé.

<details>
<summary>Plus de détails</summary>

**Objectif:** Suivre un événement déclaré jusqu'au nœud déclarant et son écriture de données.

**Avant cette leçon:** [c02 · Controller](../01-logic/02-controller.md), [c06 · Button controller](../02-actions/01-button_controller.md).

## Lire la page

`connect_onclick` déclare un écouteur appartenant au nœud Source. Intégré `this` est le nœud déclarant, tandis que `event.target` peut être un descendant. La section enregistre l'ID de la puce cliquée ; la saisie enregistre la longueur et la dernière touche ; le survol écrit une classe.

L'événement propre de l'entrée `event.target.value.length` est utilisé uniquement pour expliquer la charge utile de cet événement, non pour extraire les contrôles non liés ou créer un état de formulaire parallèle. L'état du champ d'application normal utilise une `value` liaison comme dans b04.

Python construit Source sur le serveur ; son homologue JavaScript le construit sur Node/Bun ou dans un Worker autonome. Les liaisons, les actions et toute logique s'exécutent dans le navigateur ; les chaînes Python contenant du JavaScript ne sont pas exécutées par Python.

## Essayez et prédisez le résultat

1. Cliquez sur vert : l'affichage de la section montre `chip-green`car l'enfant était la cible de l'événement.
2. Tapez « chat » : la longueur devient 3 et la dernière touche reflète votre dernier appui sur touche.
3. Passez votre souris sur/hors de la boîte : sa classe change puis revient à card.

## Modifiez-la et vérifiez-vous

Ajouter `connect_onfocus="this.SET('.key', 'focused')"` à l'entrée, rechargez et mettez-la au point avant de taper.

**Réponse:** La dernière touche affiche d'abord focalisée ; la saisie la remplace ensuite par la touche de l'événement clavier. Le même contexte Source résout `.key`.

## Le même exemple dans les étapes

Pour la plupart des éditions de champ, le `value` pointeur de b04 remplace un gestionnaire d'entrée-vers-données créé par l'auteur. Cette leçon d'événement reste utile quand la charge utile de l'événement elle-même compte. Les deux sont des mécanismes 0.2.0, non des jalons de version distincts.

## Limites et étape suivante

La suppression d'un nœud supprime ses écouteurs. Les gestionnaires nommés nécessitent un `group.method` pointé depuis `js_requires`; une méthode Logic racine utilisée par `func` n'est pas un substitut. La galerie commune n'a pas d'hôte de ressources ; la leçon du groupe nommé appartient à genro-kajenn. Le code intégré nécessite le profil CSP permissif.

Continuer avec [c08 · Récit de bout en bout](../04-complete_examples/01-end_to_end.md). Voir aussi [guide de liaison de données](https://gramlot.readthedocs.io/en/latest/docs/public/097-data-binding.html#gc-095-075) explique le contrat complet.

**Données d'exemple:** `01-events_data.tytx` fournit le Bag initial en Python et JavaScript. Les valeurs par défaut d'interface initialisent l'état de l'interface utilisateur ; les liaisons gèrent les modifications ultérieures.

</details>
