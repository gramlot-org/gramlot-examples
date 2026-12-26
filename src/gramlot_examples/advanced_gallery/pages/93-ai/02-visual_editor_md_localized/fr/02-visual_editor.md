# Éditeur visuel avec assistant

L'éditeur visuel de la famille Tools, avec un chat à droite. Décrivez un changement en mots, par exemple « ajouter un formlet avec nom et email ». L'assistant évalue d'abord l'ensemble de la demande, lit les sections pertinentes des manuels Gramlot, puis applique une opération Source à la fois. L'éditeur valide chaque opération. L'assistant voit le résultat réel avant l'étape suivante. Une opération rejetée laisse la Source inchangée.

Sélectionnez d'abord un nœud pour en faire la destination par défaut. Une modification manuelle pendant une demande arrête les opérations suivantes. Chaque demande permet au maximum douze modifications et huit lectures manuelles. Le chat n'accepte que du texte ; il n'exécute jamais de scripts ni n'enregistre de fichiers.

Le volet de chat se situe à côté de l'éditeur visuel. Son PageStore envoie la Source actuelle, la sélection et les métadonnées de widget à Anthropic. L'éditeur reçoit chaque changement demandé via un chemin Data lié. La clé API reste sur le serveur.

Quand le serveur définit `GRAMLOT_AI_MODELS`: seuls ces modèles sont proposés et tout autre modèle est rejeté. Sur la galerie publique, chaque session de page a une limite de demandes. Sans clé API, la leçon affiche « Les exemples d'IA ne sont pas configurés sur ce serveur ».
