# Régions de cadre et commandes

`framePane` réutilise `borderContainer` disposition et expose `top`, `bottom`, `left`,
`right`et `center`. Le premier accès crée un vrai `contentPane` nœud Source ; les accès ultérieurs le restituent. Une région inutilisée ne consomme aucun espace. Les régions acceptent du contenu ordinaire et ne créent pas de menu automatiquement.

| Région | Contenus d'exemple |
| --- | --- |
| haut | Deux barres horizontales indépendantes, empilées verticalement |
| gauche | Deux barres verticales, dans des colonnes adjacentes |
| droite | Contenu explicatif ordinaire |
| bas | Une autre barre horizontale |
| centre | Le destinataire du document et un cadre imbriqué |

```python
frame = root.framePane(height="520px")
frame.top.menu(presentation="bar").menuline("documenti:save")
editor = frame.center.contentPane(
    frameTarget=True, node_label="editor", selfsubscribe_save="receive")
```

Exactement un nœud de contenu central est marqué `frameTarget=True`. Une commande cherche son cadre le plus proche et publie à ce nœud. Un destinataire manquant ou dupliqué empêche l'acheminement avec un diagnostic ; il n'y a pas de retour à un cadre extérieur.

Cliquez sur Haut, Gauche ou Bas et comparez l'expéditeur et la cible affichés. Ensuite, cliquez sur Enregistrement interne : seul le résultat interne change. Le destinataire externe reste distinct, même s'il contient le cadre imbriqué. Maj+clic modifie le modificateur capturé.

Le message local a exactement cinq champs : `sender`, `target`, `command`,
`parameters`et `modifiers`. L'expéditeur et la cible sont des nœuds Source actifs ; les paramètres et modificateurs sont capturés lors de l'activation. Aucune recherche DOM ou bus de messages global de page n'est ajouté par l'exemple. Les barres de titre de fenêtre, le déplacement, le redimensionnement et la modalité appartiennent à l'incrément ultérieur de dialogue/flottant, non à ce contrat de cadre.

## Lisez la composition

`main` déclare le cadre extérieur et son destinataire central. `region_tools` remplit les régions environnantes ; `nested_frame` donne à ses commandes internes un destinataire séparé. Comparez la cible rapportée après avoir cliqué sur une commande extérieure puis sur Enregistrement interne.
