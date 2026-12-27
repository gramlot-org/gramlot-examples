# Appeler des méthodes sur un nœud Source

**Essayez:** Essayez SET, PUT et FIRE et comparez la valeur avec le compteur de notifications. GET lit la valeur stockée, y compris un PUT silencieux.

Les boutons lisent et modifient les données de différentes façons. Vous apprenez la différence entre les écritures qui notifient, les écritures silencieuses, les lectures et les événements déclenchés.

**Utilisations:** Méthodes des nœuds Source, Data et locaux.

<details>
<summary>Plus de détails</summary>

**Objectif:** Distinguer les écritures qui notifient, les écritures silencieuses, les lectures et les événements déclenchés.

**Avant cette leçon:** [b01 · Pointeurs](../../02-binding/01-paths_and_updates/01-pointers.md), [c02 · Contrôleur](02-controller.md), [c04 · Expressions en ligne](04-inline_expressions.md).

## Lire la page

Les actions appellent des méthodes de leur nœud Source : `SET` écrit et notifie, `GET` lit, `PUT` écrit silencieusement, `FIRE` notifie même pour la même valeur déclenchée et se réinitialise silencieusement ensuite. `FIRE_AFTER` programme un déclenchement en millisecondes et appartient à la durée de vie du nœud.

Le compteur de notifications est un observateur de `.value`; `.read` n'est qu'un instantané affiché créé par la valeur GET.

Python construit Source sur le serveur ; son équivalent JavaScript le construit sur Node/Bun ou dans un Worker autonome. Les liaisons, les actions et toute logique s'exécutent dans le navigateur ; les chaînes Python contenant du JavaScript ne sont pas exécutées par Python.

## Essayez et prédisez le résultat

1. Commencez avec la valeur 0 et le nombre de notifications 0. Cliquez sur PUT : la valeur affichée reste 0.
2. Cliquez sur GET value : son instantané affiche 10. Cliquez sur SET : il lit 10, écrit 11 et la valeur affichée devient 11 ; les notifications deviennent 1.
3. Déclenchez « now » deux fois : les pings avancent deux fois. FIRE_AFTER rapporte « later » après environ une seconde.

## Modifiez-le et vérifiez-vous

Rechargez et cliquez sur PUT deux fois, puis GET value, puis SET.

**Réponse:** instantané 20, puis valeur affichée 21 et une notification. Les écritures silencieuses modifient les données même si les affichages abonnés n'ont pas été notifiés.

## Limites et étape suivante

PUT n'est pas un deuxième stockage d'état et ne signifie pas que l'écriture a échoué. Ne l'utilisez pas quand d'autres vues doivent se mettre à jour immédiatement. Un déclenchement différé est annulé quand son nœud propriétaire est supprimé.

Continuer avec [c06 · Contrôleur de bouton](../02-actions/01-button_controller.md). Voir aussi [le guide de liaison de données](https://gramlot.readthedocs.io/en/latest/docs/public/097-data-binding.html#gc-095-065) explique le contrat complet.

**Données d'exemple:** `05-node_methods_data.tytx` fournit le Bag initial en Python et JavaScript. Les valeurs par défaut de l'interface initialisent l'état de l'interface utilisateur ; les liaisons gèrent les modifications ultérieures.

</details>
