# Tchat IA avec images

Rédigez un message et appuyez sur **Envoyer**. PageStore envoie la conversation au modèle Anthropic choisi dans **Chat** et écrit la réponse dans la conversation liée. Demandez-lui de dessiner une image. Le serveur utilise le modèle OpenAI choisi dans **Image** pour générer un PNG.
`/image <description>` demande directement une image.

Ouvrez l'engrenage pour modifier le titre, les instructions ou les notes de fond. Ils modifient la prochaine demande. **Nouvelle conversation** efface l'historique et les paramètres. Vos sélections de modèle restent.

Le **+** bouton joint des images, des PDF et des fichiers texte/code UTF-8. Choisissez jusqu'à cinq fichiers. Le navigateur les télécharge par blocs de 256 KiB, puis envoie leurs références détenues par la page avec le message. Le fournisseur peut utiliser leur contenu dans les tours suivants dans sa limite de contexte.

Le volet de tchat partage sa conversation avec PageStore via une liaison Data. PageStore appelle les fournisseurs et retourne du texte ou une Source contenant l'image générée. Les identifiants restent sur le serveur.

Le serveur revérifie chaque choix. Un modèle qui n'est pas proposé est rejeté avant tout appel fournisseur. Quand le serveur définit `GRAMLOT_AI_MODELS`; seuls ces modèles sont proposés. Sur la galerie publique, chaque session de page peut envoyer un nombre limité de messages et générer un nombre limité d'images ; l'avis au-dessus de l'entrée indique quand la limite est atteinte. Sans clés API la leçon affiche « Les exemples d'IA ne sont pas configurés sur ce serveur ».

Aucun streaming, annulation ou archive persistante n'est implémenté. La fermeture de la page termine la conversation.
