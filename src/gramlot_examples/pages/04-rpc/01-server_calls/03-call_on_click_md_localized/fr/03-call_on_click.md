# Appeler le serveur depuis un bouton

**Essayez:** Réservez l'article indisponible, puis essayez l'action protégée. Les messages d'erreur distinguent une erreur d'application d'une authentification manquante.

Les boutons appellent les endpoints et affichent les erreurs. Vous apprenez comment l'échec applicatif diffère d'une demande refusée ; tous deux conservent le résultat antérieur. La section suivante **0.2.15** compare la Source protégée avec du simple contenu masqué. Cette galerie démontre le refus anonyme ; le guide Kajenn couvre l'accès authentifié.

**Utilise:** Bouton déclenché `dataRpc` et autorisation d'endpoint (0.2.14) ; autorisation Source dans la partie suivante (0.2.15).

<details>
<summary>Plus de détails</summary>

**Objectif:** Comparer l'échec applicatif et l'autorisation par défaut-refuser sur le même pattern de bouton.

**Avant cette leçon:** [c06 · Contrôleur de bouton](../../03-controllers/02-actions/01-button_controller.md), [c09 · Endpoint](01-endpoint.md), [c10 · Appeler au changement](02-call_on_change.md).

## Lisez la page

Un `dataRpc` imbriqué est le mécanisme de clic du bouton. Reserve lève délibérément ; Cancel est protégé par `auth="admin"`. `_onError` écrit le code/message d'erreur dans Data. Un appel échoué ne remplace pas `.reserved`.

```python
reserve.dataRpc("reserve", result_path=".reserved", item="=.item", _onError=SHOW_ERROR)
```

`error.remoteName` est le nom de classe de l'exception levée par le serveur : `OutOfStock` dans les deux jumeaux. La page affiche `error.code` et `error.message`.

Python construit Source sur le serveur ; son équivalent JavaScript le construit sur Node/Bun ou dans un Worker autonome. Les méthodes Endpoint/fragment s'y exécutent aussi ; les liaisons et toute Logic s'exécutent dans le navigateur. Un Worker n'est pas un serveur privé.

## Essayez et prédisez le résultat

1. Réservez Lamp : attendez-vous à `application_error: Lamp is out of stock`; Reserved reste vide.
2. Annulez dans la galerie anonyme ordinaire : attendez-vous à `not_authenticated`; Reserved reste vide et la méthode protégée ne s'exécute pas.

## Modifiez-le et vérifiez

Ajoutez `stock.reserved` avec la valeur `"unchanged"` à `03-call_on_click_data.tytx` et répétez les deux échecs.

**Réponse:** la valeur existante reste inchangée ; un appel échoué n'est pas un résultat null/false réussi. L'affichage des erreurs change à la place.

## Le même exemple à travers les étapes

c06 imbriquait un contrôleur local dans un bouton. Cette étape 0.2.14 imbrique `dataRpc` à la place : la transmission et la tuyauterie résultat/erreur appartiennent au provider. Vous n'écrivez pas un contrôleur local uniquement pour construire une requête HTTP.

À la fin de l'étape endpoint 0.2.14, retournez à [c08 · Histoire de bout en bout](../../03-controllers/04-complete_examples/01-end_to_end.md) pour son extension de citation/résultat/erreur séparément identifiée avant de continuer ci-dessous.

## Étape ultérieure : autorisation Source (0.2.15)

Conservez l'essai endpoint 0.2.14 ci-dessus. La section ajoutée démontre une capacité ultérieure sur la même page : `auth="admin"` supprime un paragraphe protégé de la Source renvoyée quand l'environnement n'a pas d'identité autorisée. Le paragraphe caché reste dans Source et le DOM avec `hidden=True`.

Sur le FileServer commun, inspectez la réponse Source principale et le DOM. Ne vous attendez à aucun `protected-source` nœud et aucun marqueur « Source-auth » ; attendez-vous à ce que `hidden-source` existe malgré son invisibilité. Exercice : dans votre copie modifiable, supprimez uniquement l' `auth` attribut du paragraphe protégé. **Réponse:** il est maintenant livré et visible. Restaurez la règle après l'essai. Masquer un nœud ne protège pas son contenu.

L'authentification allow/deny et une demande anonyme ultérieure appartiennent à la [procédure pas à pas d'authentification Kajenn](https://gramlot-py-server.readthedocs.io/en/latest/505-kajenn.html#gp-505-030), utilisant son intégration d'identité de site existante. La procédure pas à pas vérifie les demandes anonymes, refusées, autorisées et à nouveau anonymes ; la galerie commune n'implémente pas de système de connexion.

## Limites et prochaine étape

Un adaptateur sensible à l'identité peut produire différents résultats d'authentification selon les balises de l'utilisateur. Cette page montre le refus par défaut, non une connexion ou une matrice d'authentification allow/deny. La section 0.2.15 séparément étiquetée démontre l'omission de Source ; les boutons de point de terminaison restent à l'étape 0.2.14 antérieure. Sans `_onError`, les défaillances atteignent la console.

Continuez avec [c12 · Distante](../02-remote_data/01-remote.md). Voir aussi [guide des appels serveur](https://gramlot.readthedocs.io/en/latest/docs/public/098-server-calls.html#gc-095-100) explique le contrat complet.

**Exemple de données:** `03-call_on_click_data.tytx` fournit le Bag initial en Python et JavaScript. Les valeurs par défaut de l'interface initialisent l'état de l'interface utilisateur ; les liaisons de données gèrent les modifications ultérieures.

</details>
