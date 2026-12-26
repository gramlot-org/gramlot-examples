# Charger un fragment Source distant

**Essayez:** Choisissez Lamp, Desk ou Chair. Le serveur construit le fragment de détail sélectionné ; la page remplace uniquement cette section.

Un choix charge un fragment de page construit par l'hôte. Vous apprenez quand demander une structure avec `remote` plutôt qu'une valeur avec `dataRpc`. La méthode de fragment reste fixe ; ses paramètres peuvent changer.

**Utilise:** La liaison de données et la Source distante déclarative.

<details>
<summary>Plus de détails</summary>

**Objectif:** Choisissez le remplacement de Source quand le serveur possède la structure du contenu.

**Avant cette leçon:** [c09 · Endpoint](../01-server_calls/01-endpoint.md), [c11 · Appel au clic](../01-server_calls/03-call_on_click.md).

## Lire la page

Le `filteringSelect` écrit `.record_id`. `remote` appartient à l'élément details, et son paramètre préfixé suit cette valeur. Python `@source` / JS `Page.registerSource('details')` déclare une méthode de fragment qui remplit une racine.

```python
details = pane.section("Waiting for the server", class_="card stack", id="details")
details.remote("details", record_id="^.record_id")
```

Le fragment contient un titre et un paragraphe de stock. Il remplace le **contenu**, de l'élément, non la section contenante. Le contenu antérieur reste pendant qu'un remplacement est en attente.

Python construit Source sur le serveur ; son équivalent JavaScript le construit sur Node/Bun ou dans un Worker autonome. Les méthodes Endpoint/fragment s'exécutent également là ; les liaisons et toute Logic s'exécutent dans le navigateur. Un Worker n'est pas un serveur privé.

## Essayez et prédisez le résultat

1. Après la première réponse, attendez Lamp et « 3 en stock ».
2. Choisissez Chair : attendez Chair et « 12 en stock ». Choisissez Desk : attendez « 0 en stock ».
3. Sur HTTP, inspectez `contentType: "source"`, `name: "details"`; aucun code d'extraction d'application ou d'insertion DOM n'est présent.

## Modifiez-le et vérifiez-vous

Modifiez le stock de Chair dans `RECORDS` de 12 à 7 et rechargez, puis sélectionnez Chair.

**Réponse:** le fragment retourné dit « 7 en stock ». Modifier la constante source nécessite un rechargement de l'hôte ; ce n'est pas une base de données partagée modifiable.

## Le même exemple à travers les étapes

En 0.2.14, `dataRpc` a apporté une valeur dans un affichage prédéclaré. En 0.2.16, `remote` peut demander à la Page de construire le contenu de cet affichage. Elle supprime la coordination explicite demande-de-fragment/montage du code de page. Ce n'est pas automatiquement plus court pour chaque problème : gardez `dataRpc` pour une valeur quand le client possède déjà la structure.

## Pratique avancée

Après l'essai basique, sélectionnez un enregistrement invalide en modifiant la valeur d'une option dans votre **fichier source** et rechargement. Montez d'abord un enregistrement valide, puis choisissez l'enregistrement invalide. Attendez-vous à ce que le contenu précédent reste et à un échec console. Restaurez l'option après. N'inventez pas de rappel d'erreur sur distance. Le nom de la méthode est fixe ici ; s'il provenait de Data, un nom vide ou nul rejetterait la demande avec une erreur, et `_if` (par exemple `_if="record_id"`) c'est comment une page ne fait aucune demande alors que rien n'est choisi.

Pour les fragments imbriqués, la méthode propriétaire peut déclarer une autre `.remote(...)` dans la Source renvoyée. Chaque fragment a sa propre durée de vie ; cette page ne prétend pas être un exercice complet de fragments imbriqués.

## Limites et étapes suivantes

Un fragment est typé Source, non un point de terminaison retournant du texte HTML. Une demande est en cours pour l'élément et sa réponse monte toujours : le premier changement pendant le vol attend ses paramètres et est envoyé quand la réponse arrive, et les changements ultérieurs ne font rien pendant qu'on attend. Une réponse lente peut donc laisser le contenu une sélection en retard du sélecteur jusqu'à la réponse suivante. Supprimer l'élément propriétaire annule sa demande. Un échec conserve le contenu déjà monté et est signalé à la console ; distance n'a pas de style dataRpc `_onError` rappel.

Continuez avec [c13 · Distance en cache](02-cached_remote.md). Voir aussi [guide du contenu distant](https://gramlot.readthedocs.io/en/latest/docs/public/099-remote-content.html#gc-095-105) explique le contrat complet.

**Données d'exemple:** `01-remote_data.tytx` fournit le Bag initial en Python et JavaScript. Les valeurs par défaut de l'interface initialisent l'état de l'interface utilisateur ; les liaisons gèrent les modifications ultérieures.

</details>
