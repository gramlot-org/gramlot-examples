# Écho et réponses interactives

Écrivez un message et appuyez sur **Envoyer**. Votre message et une réponse vide s'affichent à la fois. Le serveur écrit ensuite l'écho mot après mot, comme un modèle écrit une longue réponse. La ligne de rétroaction au-dessus de l'entrée indique ce que fait le serveur. Ces pauses facilitent seulement l'observation de la démo ; l'écho de base est immédiat.

Choisir **Exemple Source** deux fois. Chaque réponse est un panneau de commande avec trois onglets.

- **Client**: nom (obligatoire), e-mail (validé), date de livraison, méthode d'expédition et notes.
- **Articles**: une grille modifiable. `total` est la formule de colonne `quantity * price`. Le pied de page affiche le total. **Ajouter une ligne** et **Supprimer** (sélectionnez d'abord une ligne) pour modifier les lignes.
- **Résumé**: nom du client, nombre de lignes, total, pourcentage de TVA et montant brut. **Confirmer** marque le panneau comme confirmé et désactive ses champs. Il n'envoie rien au serveur.

Modifiez un panneau et regardez l'autre : il conserve ses propres valeurs. Chaque panneau a son propre chemin Data relatif (`.order` sous le chemin du message). L'envoi d'un autre message préserve les deux panneaux, leurs valeurs et leur DOM. **Nouvelle conversation** efface les réponses et conserve un brouillon non envoyé. La fermeture de la page termine cette conversation en mémoire.

Le **+** bouton accepte les images, PDF et texte/code UTF-8. Cet exemple affiche les noms de pièces jointes et les aperçus d'images ; il n'interprète pas les fichiers. Choisissez jusqu'à cinq fichiers. Le téléchargement démarre à la sélection et reprend au dernier bloc de 256 KiB confirmé pendant que la page est ouverte.

Le compositeur envoie une demande via une liaison Data. L'async `process_message`
du PageStore écrit les parties de la réponse dans `reply_node` via `run_sync`. Il peut également retourner du texte brut ou un panneau Source Gramlot complet en tant que contenu final. Les commentaires et les réponses reviennent par la même liaison. Le panneau Source utilise des champs ordinaires, des formules et une grille, ce qui vous permet de le modifier sur place.

Ouvrir **Code** pour comparer comment chaque serveur construit la conversation. Cette leçon s'exécute localement sans service IA ni identifiants de fournisseur.
