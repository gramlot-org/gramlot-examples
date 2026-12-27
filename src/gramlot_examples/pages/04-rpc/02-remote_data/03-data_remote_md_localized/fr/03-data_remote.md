# Récupérer les données avec dataRemote

**Essayez:** Comparez le menu en direct avec Lire la valeur actuelle. Modifier le tableau met à jour la vue liée ; l'instantané explicite reste inchangé jusqu'à ce que vous relisiez.

Un menu se charge quand son chemin Data est lu. Vous apprenez comment `dataRemote` fournit des valeurs à la demande. Le bouton de lecture copie la valeur que la lecture retourne. Après l'expiration du cache de cinq secondes, la prochaine lecture s'exécute à nouveau ; l'expiration seule n'effectue aucun appel.

**Utilise:** La liaison de données et un résolveur soutenu par un endpoint. Un exemple en mémoire, non un service de base de données.

<details>
<summary>Plus de détails</summary>

**Objectif:** Distinguer l'installation du résolveur, la première lecture, la réponse et l'actualisation ultérieure.

**Avant cette leçon:** [c09 · Endpoint](../01-server_calls/01-endpoint.md), [c10 · Appel au changement](../01-server_calls/02-call_on_change.md), [c13 · Distant en cache](02-cached_remote.md).

## Lire la page

`dataRemote` installe un résolveur à `.menu`. L'installation seule n'envoie aucun appel : l'appel se produit quand le chemin est lu, et le `^.menu` du paragraphe le lit au démarrage.

```python
pane.dataRemote(".menu", "load_menu", cacheTime=5, table="^.table")
```

`sync` est vrai par défaut, comme dans l'héritage. Sur HTTP, la lecture attend alors : une requête synchrone retourne la réponse, et la valeur est stockée au chemin sans l'annoncer aux consommateurs, car le lecteur l'a déjà. La page est bloquée jusqu'à l'arrivée de la réponse, et les navigateurs déconseillent la requête synchrone sur le thread principal. Dans un Worker sans serveur, ou avec `sync=False`, une lecture n'attend jamais : elle retourne la valeur stockée (null avant le premier appel), lance l'appel, et la réponse est écrite au chemin et annoncée aux `^` consommateurs. Le bouton Lire la valeur actuelle appelle la logique nommée : `node.GET('.menu')` lit le chemin et `node.SET('.read_value', ...)` affiche cet instantané. Une réponse ultérieure met à jour Menu ; elle ne change pas rétroactivement un instantané déjà copié. Lisez `readMenu` dans l'onglet **logic.js** de la galerie (la classe Logic de `03-data_remote.js`) à côté de la source Python.

Python construit Source sur le serveur ; son équivalent JavaScript le construit sur Node/Bun ou dans un Worker autonome. Les méthodes Endpoint/fragment s'exécutent là aussi ; les liaisons et toute logique s'exécutent dans le navigateur. Un Worker n'est pas un serveur privé.

## Essayez et prédisez le résultat

1. À l'ouverture, le paragraphe lit puis affiche « Soupe, Risotto, Poisson ». L'instantané de lecture est vide jusqu'à ce que vous appuyiez sur le bouton.
2. Appuyez sur Lire la valeur actuelle dans les cinq secondes suivant le chargement : l'instantané affiche le menu stocké ; aucun appel supplémentaire n'est nécessaire.
3. Choisir Drinks : comme l'ancien resolver avait déjà été appelé, son remplacement s'appelle immédiatement, de manière asynchrone, et Menu devient « Water, Lemonade, Coffee ». L'ancien snapshot reste inchangé jusqu'à une autre lecture explicite.

## Changez-le et vérifiez vous-même

Pour isoler **l'installation de la première lecture**, supprimez temporairement la `result.p("^.menu", id="menu")` déclaration dans votre copie modifiable. Gardez le bouton et `.read_value` l'affichage.

**Réponse:** l'ouverture installe le resolver mais n'effectue pas l'appel `load_menu`. Sur HTTP, le premier clic sur le bouton appelle de manière synchrone et affiche le menu chargé immédiatement. Dans un Worker, ou avec `sync=False`, il retourne la valeur actuelle vide et démarre un appel, et un deuxième clic après la réponse affiche le menu. Aucune extraction ou attente explicite n'a été ajoutée à la page.

## Le même exemple à travers les étapes

de la version 0.2.14 `dataRpc` déclenche explicitement un calcul Page et place son résultat dans Data. En 0.2.16, une lecture d'un chemin Data déclaré peut posséder ce chargement via un resolver : vous n'écrivez plus la coordination « si absent ou expiré, appeler et stocker ». La méthode du point de terminaison reste le même type de méthode Page.

C'est une variation de Data soutenu par le serveur, pas un remplacement automatique pour chaque RPC. Choisissez dataRpc pour une action/rappel d'erreur commandée, remote pour le contenu Source, et dataRemote pour les valeurs pilotées par la lecture. Les exercices avancés modifient cette même page de menu plutôt que d'introduire un système parallèle de demande/état.

## Pratique avancée

Commencez chaque essai par un rechargement et inspectez uniquement `load_menu` les appels dans Network sur HTTP. Dans un environnement Worker, les appels équivalents sont des messages.

- **Expiration puis lecture (5).** Attendez la première réponse, puis attendez plus de cinq secondes sans rien changer. Aucun appel piloté par un minuteur n'est attendu. Appuyez sur Lire la valeur actuelle : sur HTTP, il appelle de manière synchrone et affiche la nouvelle valeur ; avec `sync=False`, ou dans un Worker, il affiche immédiatement l'ancienne valeur et démarre une actualisation. Lisez à nouveau dans la fenêtre de cache : aucun appel supplémentaire n'est nécessaire. Avec `sync=False`, lisez deux fois pendant qu'une réponse volontairement retardée est en attente : un seul appel est en cours.
- **Zéro (0).** Dans la variante sans consommateur automatique de l'exercice ci-dessus, changez `cacheTime=5` à 0. Sur HTTP, chaque clic appelle de manière synchrone et affiche le résultat frais. Avec `sync=False`, le premier clic lance un appel et retourne vide ; une fois terminé, le clic suivant affiche le résultat précédent **et lance un autre appel**. Les écritures sans cache n'émettent pas d'événement Data, donc un paragraphe Menu lié en permanence n'annoncerait pas la réponse complétée ; ne confondez pas cela avec un transport échoué.
- **Une fois (`None`, JS `null`, ou négatif).** Lectures répétées : un appel par résolveur installé. Modifiez Table après qu'il ait appelé : l'argument réactif remplace le résolveur, qui appelle immédiatement ; « une fois » n'est pas pour toujours sur toutes les combinaisons de paramètres.
- **Échec.** Remplacez la valeur créée de l'option Drinks par une clé manquante, rechargez, chargez d'abord Dishes, puis sélectionnez-la. Attendez-vous à une erreur de console tandis que le dernier menu réussi demeure. Restaurez l'option. Aucun rappel d'erreur personnalisé n'est inventé.
- **Condition et durée de vie.** Dans une copie modifiable, ajoutez une case à cocher activée avec `value="^.enabled", default=True` et `enabled="^.enabled", _if="enabled"`. La désactiver supprime le résolveur et conserve la dernière valeur ; un appel déjà en cours n'est pas annulé et écrit toujours sa propre valeur. La réactivation après qu'il ait précédemment appelé fait appeler le résolveur de remplacement immédiatement. Supprimer la branche Source propriétaire de la déclaration ou disposer de la page abandonne l'appel en cours ; un appel abandonné n'écrit rien. Ces déclarations conditionnelles utilisent du code en ligne et nécessitent le profil CSP autorisé.

Ce sont des essais avancés distincts, pas des prérequis pour la première lecture de menu. La séquence de publication continue avec les futures fonctionnalités convenues ; l'extension complète de page et la qualification à l'échelle de l'environnement sont des travaux planifiés distincts.

## Limites et étape suivante

Sur HTTP, une lecture avec un cache expiré attend la réponse actualisée ; avec `sync=False`, ou dans un Worker, une lecture n'en est pas une promesse. `cacheTime` utilise **secondes**, contrairement aux délais de contrôleur en millisecondes. `None` (null JS) ou une valeur négative signifie une fois par instance de résolveur ; 0 signifie chaque lecture explicite (avec `sync=False`, une lecture pendant un appel ne lance aucun autre appel). Les échecs conservent la valeur stockée et nomment la déclaration : une lecture synchrone lève l'erreur au lecteur, un appel asynchrone atteint la console.

`dataRemote` accepte `_onCalling` (un résultat `false` ne fait aucun appel et une lecture ultérieure réessaie), mais ne copiez pas `_onResult` ou `_onError` sur celui-ci, ou utilisez `_init`, `_onBuilt`, `_onStart` là. Un environnement conscient de l'authentification est toujours nécessaire pour les méthodes protégées. Ce menu en mémoire n'est pas un service de base de données.

Poursuivre avec [séquence de configuration et de libération](https://gramlot.readthedocs.io/en/latest/docs/public/025-try.html). Voir aussi [guide de contenu distant](https://gramlot.readthedocs.io/en/latest/docs/public/099-remote-content.html#gc-095-105) explique le contrat complet.

**Données d'exemple:** `03-data_remote_data.tytx` fournit le Bag initial en Python et JavaScript. Les valeurs par défaut d'interface initialisent l'état de l'interface utilisateur ; les liaisons de données gèrent les modifications ultérieures.

</details>
