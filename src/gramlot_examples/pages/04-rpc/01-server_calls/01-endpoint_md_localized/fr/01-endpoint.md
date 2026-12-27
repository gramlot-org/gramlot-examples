# Définir et appeler un point de terminaison serveur

**Essayez ceci:** La page envoie le prix et le taux de TVA une fois au démarrage. Le serveur retourne le montant brut, qui apparaît ci-dessous via une liaison Data.

Un point de terminaison reçoit des paramètres et retourne une valeur qui apparaît dans la page. Vous apprenez comment `dataRpc` place le résultat dans Data sans écrire vous-même la gestion des requêtes et réponses.

**Utilise:** la liaison Data et `dataRpc`. L'hôte exécute le point de terminaison : Python, Node/Bun ou le Worker autonome.

<details>
<summary>Plus de détails</summary>

**Objectif:** Suivre un appel de point de terminaison déclaratif des paramètres à Data.

**Avant cette leçon:** [c01 · Formule](../../03-controllers/01-logic/01-formula.md), [c08 · Récit de bout en bout](../../03-controllers/04-complete_examples/01-end_to_end.md).

## Lisez la page

Un point de terminaison calcule une **valeur**, pas Source. Python marque `with_vat` avec `@endpoint`; JavaScript appelle `Page.registerEndpoint('with_vat')`. `dataRpc` fournit l'appel et le placement du résultat.

```python
pane.dataRpc("with_vat", result_path=".gross", price="=.price", rate="=.rate", _init=True)
```

`=` lit les valeurs pour l'appel initial sans les rendre des déclencheurs. `_init` s'exécute après l'installation de Data initial et des valeurs par défaut. Python reçoit des arguments nommés et déclare `**kwargs` pour les arguments supplémentaires créés ; JS reçoit un objet. Chaque appel serveur crée une Page nouvelle, donc ses champs ne sont pas un stockage de session.

Les deux versions arrondissent le total à la moitié vers le haut jusqu'au centime avec `floor(x + 0.5) / 100`. Le `round` de Python arrondit la moitié au pair et `Math.round` arrondit la moitié vers le haut, donc pour un prix de 0,5 et un taux de 1, Python `round` donne 0,5 et `Math.round` donne 0,51.

Python construit Source sur le serveur ; son homologue JavaScript le construit sur Node/Bun ou dans un Worker autonome. Les méthodes d'endpoint/fragment s'y exécutent aussi ; les liaisons et toute logique s'exécutent dans le navigateur. Un Worker n'est pas un serveur privé.

## Essayez et prédisez le résultat

1. Attendez-vous à un prix de 12,5, un taux de TVA de 22 et, après la réponse, un total de 15,25.
2. Dans un environnement HTTP, filtrez les requêtes réseau pour les enveloppes RPC avec `name: "with_vat"`; bootstrap/main est un appel distinct. En mode autonome, cela utilise des messages Worker, pas HTTP.

## Modifiez et vérifiez vous-même

Changez `invoice.price` à 20 dans `01-endpoint_data.tytx` et rechargez.

**Réponse:** total 24,4, de `floor(20 * 122 + 0.5) / 100`. `result_path` dirige la valeur dans Data ; la `^.gross` affichage existant suit alors sans gestionnaire séparé de réponse vers DOM.

## Le même exemple à travers les étapes

Revisitez le brut calculé de c01. Là, le navigateur possède la formule ; ici, le point de terminaison Page la possède et `dataRpc` déclare la gestion du transport/résultat. Cela ajoute une limite serveur, donc ce n'est pas une affirmation de moins de lignes totales qu'une formule locale. La simplification est la suppression du code d'enveloppe de requête et de routage de résultat de l'application.

## Limites et étape suivante

Cette leçon envoie un appel initial unique ; elle n'a ni contrôle de prix en direct ni persistance. La TVA est un pourcentage, contrairement au taux fractionnaire de c01. N'en déduisez pas une intégration de connexion ou de base de données à partir d'un endpoint.

Continuez avec [c10 · Appel au changement](02-call_on_change.md). Voir aussi [le guide des appels serveur](https://gramlot.readthedocs.io/en/latest/docs/public/098-server-calls.html#gc-095-100) explique le contrat complet.

**Données d'exemple:** `01-endpoint_data.tytx` fournit le Bag initial en Python et JavaScript. Les valeurs par défaut de l'interface initialisent l'état de l'interface utilisateur ; les bindings gèrent les modifications ultérieures.

</details>
