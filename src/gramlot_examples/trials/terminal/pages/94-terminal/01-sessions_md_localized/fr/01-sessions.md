# Écho et shell local

Le terminal supérieur est connecté à la `echo` session. Type : chaque touche va au serveur et revient. **Entrée** démarre une nouvelle ligne. La barre au-dessus affiche les valeurs que le composant écrit dans Data : `connected`, `columns` et `rows`. Redimensionnez la fenêtre et les colonnes changent.

Sur un serveur de développement (`GRAMLOT_DEV` défini) un deuxième terminal ouvre la `shell`
session : un shell local sur un pseudo-terminal. Essayez `ls`, `top` ou `vim`, les flèches,
**Tab** et **Ctrl-C**. La taille du terminal atteint le shell, donc `top` se redessine à la nouvelle taille.

La Page déclare `terminal(session='echo')`. La PageStore déclare la session avec le `@terminal` décorateur : une méthode asynchrone qui reçoit la session et utilise `read`, `write` et `resized`. Les octets voyagent sur leur propre WebSocket,
`/gramlot/terminal`, pas via Data. `write` attend tandis que l'écran a 1 Mo non encore écrit, donc le shell n'est pas lu plus vite que le navigateur ne peut le dessiner.

Le shell s'exécute avec les droits du processus serveur. Il n'est jamais proposé sur un serveur sans `GRAMLOT_DEV`. Il répond seulement à une connexion de cette machine (`session.client` est une adresse de bouclage), car un programme sur une autre machine peut envoyer n'importe quel `Host` en-tête. Il répond également seulement à une page ouverte à `localhost` ou
`127.0.0.1` (`session.host`) : la vérification d'origine du socket compare `Origin` avec
`Host`, qu'une page de rebinding DNS dans un navigateur local peut rendre égale.
