# Appeler le serveur quand une valeur change

**Essayez:** Modifiez la quantité plusieurs fois rapidement. Une requête démarre après que vous ayez pausé la saisie; comparez le statut et le devis retourné.

Un champ demande un résultat quand sa valeur change. Vous apprenez comment un délai groupe les modifications proches et comment la page distingue une requête en attente du dernier résultat reçu.

**Usages:** Liaison de données et déclenchement différé des `dataRpc` appels réactifs.

<details>
<summary>Plus de détails</summary>

**Objectif:** Déboguer un appel d'endpoint et distinguer les valeurs en attente des valeurs reçues.

**Avant cette leçon:** [c02 · Controller](../../03-controllers/01-logic/02-controller.md), [c09 · Endpoint](01-endpoint.md).

## Lisez la page

Le `quote` point de terminaison facture 10 chacun en dessous de la quantité 10 et 8 chacun à partir de 10. `quantity="^.quantity"` déclenche les appels; `_delay=500` attend une pause. `_onCalling` écrit le statut avant d'envoyer, `_onResult` après avoir écrit `.total`.

```python
pane.dataRpc("quote", result_path=".total", quantity="^.quantity", _delay=500, _init=True,
             _onCalling="this.SET('.status', 'Asking the server for ' + quantity)",
             _onResult="this.SET('.status', 'Answered ' + result + ' for ' + quantity)")
```

Python construit Source sur le serveur; son homologue JavaScript le construit sur Node/Bun ou dans un Worker autonome. Les méthodes Endpoint/fragment s'y exécutent aussi; les bindings et toute Logic s'exécutent dans le navigateur. Un Worker n'est pas un serveur privé.

## Essayez et prédisez le résultat

1. Attendez « Answered 10 for 1 ».
2. Remplacez Quantity par 12, puis arrêtez de taper. Après la pause et la réponse, attendez-vous à un total de 96 et « Answered 96 for 12 ».
3. Sur HTTP inspectez `quote` les appels; plusieurs modifications dans une même fenêtre silencieuse de 500 ms sont combinées, mais les modifications espacées plus loin peuvent chacune faire un appel.

## Changez-le et vérifiez-vous

Essayez les quantités 9 et 10 séparément, en attendant chaque réponse.

**Réponse:** totales 90 et 80. Le seuil de l'endpoint, pas une astuce d'affichage client, change le prix unitaire. Un réseau lent peut rendre le statut Asking plus facile à voir.

## Le même exemple à travers les étapes

c02 utilisé `_delay` pour un effet de statut de recherche local. c10 réutilise cette déclaration pour un calcul serveur; aucune minuterie d'application supplémentaire, appel fetch ou écriture de résultat vers Data séparé n'est nécessaire. Le calcul de l'endpoint reste du code serveur.

## Limites et prochaine étape

Le débounce n'est pas une garantie d'une requête pour tous les modèles de saisie. `_delay` remplace l'appel qui est programmé, jamais l'appel en vol: un appel est en vol à la fois, sa réponse est toujours écrite, le premier déclenchement pendant le vol attend avec ses arguments et est envoyé quand la réponse arrive, et les déclenchements ultérieurs ne font rien tandis qu'un attend. Un résultat `false` de `_onCalling` ne fait aucun appel. Les callbacks ici sont inline et ont besoin du profil CSP autorisé.

Continuez avec [c11 · Appeler au clic](03-call_on_click.md). Voir aussi [guide des appels serveur](https://gramlot.readthedocs.io/en/latest/docs/public/098-server-calls.html#gc-095-100) explique le contrat complet.

**Données d'exemple:** `02-call_on_change_data.tytx` fournit le Bag initial en Python et JavaScript. Les valeurs par défaut d'interface initialisent l'état de l'interface utilisateur ; les bindings gèrent les modifications ultérieures.

</details>
