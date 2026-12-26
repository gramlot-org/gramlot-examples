# Conserver un brouillon lors de la consultation des paramètres

1. Ouvrir **Paramètres** avec l'engrenage juste avant **Détails**. Dans **Général**, remplacer Alex par votre nom d'affichage.
2. Développer **Connexions** et choisir **Proxy**. Appuyer sur Entrée `proxy.example.org`. Avec le clavier, placez le focus sur Connexions, appuyez sur Flèche droite pour le développer, Flèche droite à nouveau pour atteindre Proxy, puis Entrée.
3. Revenir à **Général**. Votre nom est toujours là. Définissez un modèle dans **LLM** et une branche dans **Repository**. Fermer Paramètres et ouvrir **Détails** pour voir l'hôte proxy aux côtés du profil mis à jour.
4. Faites glisser le séparateur pour redimensionner l'arborescence. Développer **Apparence** et sélectionner **Thème**, **Style** ou **Widgets**. Réduisez la fenêtre et la navigation se déplace au-dessus de l'éditeur.
5. Ouvrir **Détails**. Passer de **Connexion** à **Branche** pour voir un OptionsPane générique avec une navigation indépendante.

## Fonctionnement de la sélection

Chaque appel à `section(path, title)` ajoute une entrée d'arborescence et retourne un volet de contenu. Déclarez `connections` avant `connections.proxy`. L'arborescence écrit le chemin sélectionné dans `.selectedPath`. La pile le lit comme `selectedPage` et affiche le volet correspondant. Les éditeurs masqués restent montés. L'aperçu lit les mêmes liaisons relatives que les entrées.

IndexPage transmet un **SettingsPane** à la méthode des paramètres de la page. Déclarez uniquement les sections spécifiques à votre application. Gramlot ajoute **Apparence** en dernier, y compris l'héritage **Thème**, **Style** et **Widgets** sections enfants. Appeler la méthode de paramètres parent ou ajouter Appearance vous-même dupliquerait ce travail.

**Détails** utilise un **OptionsPane** directement. Il n'affiche que les sections que vous déclarez. Son propre `connectionPreview` datapath garde la sélection indépendante de Settings. Les champs en lecture seule utilisent des pointeurs absolus tels que `^index.proxy` pour suivre les modifications dans l'espace de travail.

Le profil exemple réside dans Data. Il n'effectue aucune demande de référentiel ou de modèle. Une application fournit sa propre opération de sauvegarde et conserve les credentials sur le serveur.
