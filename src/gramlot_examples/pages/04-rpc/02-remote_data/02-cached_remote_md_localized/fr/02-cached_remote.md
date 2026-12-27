# Mettre en cache les fragments distants

**Essayez ceci:** Basculez de Lamp à Spotlight, puis à Chair. Les deux premiers partagent une catégorie, donc le compteur de fragments montés reste inchangé jusqu'à Chair.

Réexaminez **Distant** avec mise en cache. Demandez le même contenu à nouveau et observez le compteur de fragments montés : vous apprenez comment les entrées inchangées peuvent réutiliser le fragment actuel. Le compteur mesure les montages, non les appels réseau.

**Utilise:** La liaison de données et la Source distante mise en cache. La règle de requête et la condition de disponibilité `_if` sont celles du cœur actuel.

<details>
<summary>Plus de détails</summary>

**Objectif:** Réutiliser le dernier fragment monté lorsque les entrées pertinentes restent les mêmes.

**Avant cette leçon:** [b02 · Chemin de données variable](../../02-binding/01-paths_and_updates/02-variable_datapath.md), [c12 · Distant](01-remote.md).

## Lisez la page

La fiche produit utilise le chemin de données variable de b02. Le fragment dépend de **catégorie**, pas du nom du produit : Lamp et Spotlight sont tous deux de l'éclairage. `_onRemote` s'exécute après un montage réussi.

```python
rules.remote("rules", category="^.category", _cachedRemote=True, _onRemote=ON_REMOTE)
```

**Fragments montés** comptent les montages réussis, non les requêtes envoyées. Une requête échouée envoie du trafic sans l'incrémenter, et une requête ignorée par `_cachedRemote` n'en envoie pas. Pour vérifier un appel HTTP ignoré, inspectez les enveloppes réseau avec `contentType: "source"` et `name: "rules"`; ne comptez pas bootstrap/main. L'utilisation autonome utilise plutôt des messages Worker.

Python construit Source sur le serveur ; son homologue JavaScript le construit sur Node/Bun ou dans un Worker autonome. Les méthodes d'endpoint/fragment s'y exécutent aussi ; les liaisons et toute logique s'exécutent dans le navigateur. Un Worker n'est pas un serveur privé.

## Essayez et prédisez le résultat

1. Attendez les règles d'éclairage de Lamp : Fragments montés = 1.
2. Choisissez Spotlight : le nom du produit change, les règles restent les mêmes, les montages restent 1, et aucun appel de règles supplémentaires ne devrait être envoyé.
3. Choisissez Chair et attendez : les montages deviennent 2 et les règles de sièges apparaissent. Retournez à Lamp et attendez : les montages deviennent 3. C'est un cache de dernier résultat, pas un dictionnaire conservant toutes les catégories.

## Modifiez-le et vérifiez vous-même

Supprimez uniquement `_cachedRemote=True` de la déclaration, rechargez, attendez Lamp, puis choisissez Spotlight.

**Réponse:** les mêmes règles visibles sont demandées/montées à nouveau et le comptage devient 2. Restaurez l'attribut après. Comparez les observations de transport séparément du comptage des montages.

## Le même exemple à travers les étapes

c12 a déclaré un remplacement de Source réactif. Ici l'un `_cachedRemote=True` La déclaration supprime le besoin pour le code de page de se souvenir quelles entrées ont produit le fragment actuellement affiché et de décider s'il faut appeler à nouveau. Le contexte produit peut changer tandis que les entrées pertinentes du fragment restent égales.

`_cachedRemote` compare le nom de la méthode et le **instantané TYTX des paramètres, pris au moment de la requête**, avec la requête en cours ; en l'absence de requête en cours, avec le fragment monté en dernier. Un échec ne remplace pas cet enregistrement ; un fragment monté à partir du code avec `gramlot.src.remoteSource` le fait. Muter un Bag/objet sur place peut modifier l'instantané suivant même si son identité d'objet reste la même. Réordonner les clés d'objet peut produire un instantané différent et un appel supplémentaire ; aucune normalisation insensible à l'ordre n'est promise.

## Pratique avancée

Exécutez-les séparément après l'essai de base. Rechargez entre les modifications de source pour que chaque essai commence dans un état connu.

1. **Retard A → B → A.** Laissez Lamp/éclairage (A) terminer le montage. Réponses lentes dans l'environnement HTTP, choisissez Chair/sièges (B), puis Lamp avant que B ne finisse. Attendu : la requête en cours n'est jamais annulée. Le retour à Lamp n'envoie rien pendant le vol : il marque seulement le nœud. Quand B répond, la marque rejette la réponse : les règles d'ameublement ne sont pas montées et `_onRemote` ne s'exécute pas. Le nœud lit ensuite les données actuelles à nouveau et évalue `_cachedRemote` à nouveau. Lamp a les mêmes paramètres que le fragment monté en dernier, donc aucune requête n'est envoyée. La page conserve les règles d'éclairage, et les montages restent à 1. Observez les deux `rules` requêtes dans Network : le compteur seul ne les montre pas.
2. **Paramètres mutables.** Ajoutez une entrée avec `value="^context.revision", default=1`et `context="=context"` à la déclaration distante. Après le montage de Lamp, changez la révision à 2 et quittez le champ, puis choisissez Spotlight. Attendu : le `=` paramètre seul n'est pas un déclencheur, mais le changement de contexte suivant lit le Bag modifié et envoie un nouvel appel de règles. La méthode fragment ignore déjà les champs keyword/objet inutilisés ; le texte visible reste le même et les montages deviennent 2. Ceci est une comparaison d'instantanés, pas une comparaison de même-objet.

Pour `_if`ajoutez une case à cocher Data booléenne et `enabled="^enabled", _if="enabled"` à la déclaration dans une copie séparée. `_if` est une condition de disponibilité : après un montage, la désactiver ne fait aucune requête, n'annule rien et laisse le contenu tel quel ; activez-la pour reprendre. `_else` s'exécuterait en tant que code inline tant que la condition est fausse. Testez la durée de vie de la requête par observation, sans ajouter d'état réseau ou de cache à l'application.

## Limites et étape suivante

`_onRemote` et le code conditionnel nécessitent le profil CSP inline. Un faux `_if` ne fait aucune requête, n'annule rien et peut s'exécuter `_else`. Cette leçon maintient le nom de la méthode fixe : `remote("rules", category="^.category", ...)` varie la catégorie tout en appelant toujours `rules`. Le nom peut aussi être un pointeur comme `remote("^method", ...)`: la méthode est alors lue depuis Data et un lecteur de Source ne voit plus quelle méthode s'exécute. Un nom vide ou nul rejette la requête avec une erreur, donc écrivez `_if` pour ne faire aucune requête tant qu'aucune méthode n'est choisie. La sémantique live Source-attribute-mutation reste en dehors de cette leçon.

Continuez avec [c14 · Data remote](03-data_remote.md). Voir aussi [guide du contenu distant](https://gramlot.readthedocs.io/en/latest/docs/public/099-remote-content.html#gc-095-105) explique le contrat complet.

**Données d'exemple:** `02-cached_remote_data.tytx` fournit le Bag initial en Python et JavaScript. Les valeurs par défaut de l'interface initialisent l'état de l'interface utilisateur ; les bindings gèrent les modifications ultérieures.

</details>
