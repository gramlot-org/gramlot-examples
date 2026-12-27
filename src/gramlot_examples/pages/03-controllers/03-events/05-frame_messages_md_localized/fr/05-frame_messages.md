# Échanger des messages entre les cadres

**Essayez:** Envoyez un message à l'enfant, puis répondez-y. Comparez les deux journaux pour voir quel cadre a reçu chaque message.

Envoyez un message à la page intégrée, puis répondez à partir de cette page. L'exemple réutilise le récepteur page-topic à partir de **Publier et s'abonner** et ajoute une destination à `publish`.

**Utilise:** Source, Data, Logic nommé, références iframe créées et parent/enfant directs `postMessage`. Aucun appel de point de terminaison ou messagerie serveur.

**Essayez:** modifiez le Message externe et appuyez sur Envoyer à l'enfant une fois le bouton activé. Les deux résumés changent : la publication est d'abord locale, puis atteint l'enfant sélectionné. Modifiez le Message de l'enfant et appuyez sur sa Répondre au parent. L'enfant publie d'abord localement et le parent reçoit la réponse.

<details>
<summary>Plus de détails</summary>

L'iframe `src` est lié à `^.frame_url` et sa taille provient de la `frame-preview` classe de la feuille de style de la leçon. Le contrôleur de configuration écrit `.frame_url` avec la même page et le `#child` hash, pour que la page s'ouvre elle-même dans l'iframe. L'iframe définit `src_wrapper="data"` pour charger les données d'exemple sans répéter l'en-tête et les onglets de la galerie. Dans cette page enfant, le contrôleur masque la section parent et n'écrit aucune URL, pour que l'imbrication s'arrête après un enfant. Le hash d'URL est uniquement le sélecteur de mode de cet exemple ; il n'est pas une adresse de messagerie.

Python et JavaScript passent tous deux la Source iframe comme `target`. Logic utilise `{topic: 'message', iframe: target}`. L'enfant utilise `{topic: 'message', parent: true}`. Tous les appels entre cadres utilisent postMessage, y compris les pages de même origine ; chaque page réceptrice active son subscribe_message contrôleur ordinaire.

Envoyer à l'enfant est initialement désactivé. Lorsque l'enfant est prêt à recevoir des messages, le `onStarted` handler de l'iframe définit `.childReady` à true et la liaison active le bouton. Si la connexion est interrompue, l'expéditeur affiche l'erreur de livraison. Il n'y a pas de file d'attente ou de diffusion automatique. Les objets Source/DOM restent locaux : la référence iframe sélectionne une destination locale, tandis que seules les données de message traversent la connexion. Le rechargement de l'enfant établit une nouvelle connexion.

**Exercice:** ajoutez un autre enfant possédé et envoyez uniquement à sa référence. **Réponse:** la livraison locale se produit toujours, mais seul l'enfant sélectionné reçoit la copie distante. Il n'y a pas de diffusion récursive dans cette version.

**Données d'exemple:** `05-frame_messages_data.tytx` fournit le Bag initial en Python et JavaScript. Les valeurs par défaut de l'interface initialisent l'état de l'interface utilisateur ; les liaisons gèrent les modifications ultérieures.

</details>
