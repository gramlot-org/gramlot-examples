# Publier et s'abonner à des messages

**Essayez ceci:** Exécutez le contrôleur direct, puis publiez. Les deux atteignent le même résumé ; les récepteurs indépendants montrent où chaque message a été livré.

Revisiter **Contrôleur de bouton**: un bouton appelle un contrôleur directement, un autre publie un message au même comportement. Ensuite, adressez deux récepteurs indépendants sans consulter leurs identifiants, et collectez un message dans une boîte de dialogue.

**Utilise:** Source, Data, Logic nommé, abonnements page/self, références créées et natif `ask`. Aucun appel de point de terminaison. Les leçons antérieures restent au stade 0.2.0.

**Essayez:** modifiez Message, appuyez sur Contrôleur direct, puis publiez. Le résumé est identique sauf pour la raison du déclenchement. Envoyer à gauche : seul le récepteur gauche change. Demander, puis publier vous permet de modifier le message sortant ; Annuler laisse le résumé inchangé.

<details>
<summary>Plus de détails</summary>

Le contrôleur direct conserve le mécanisme de clic c06. Le contrôleur de publication connaît le sujet `saved`; `subscribe_saved=True` connecte le récepteur. L'éditeur n'a pas besoin d'un chemin de déclenchement Data pour activer ce récepteur. La répétition du même message le livre toujours.

Chaque récepteur déclare `selfsubscribe_refresh=True`. Python transmet ce contrôleur en tant que `target`; Gramlot résout la référence créée dans le navigateur. `target.publish('refresh', {text})` adresse uniquement ce nœud. La page JavaScript fait la même déclaration, et les deux utilisent la classe Logic partagée.

`_ask` ajoute la collecte de champs natifs au contrôleur existant. Il exécute le contrôleur une fois après confirmation et jamais après annulation. Cet exemple utilise des méthodes nommées partout ; il n'a pas besoin d'évaluation JavaScript en ligne. Pour une confirmation conditionnelle, utilisez une chaîne `_ask` avec `_ask_if`; ces conditions en ligne nécessitent la politique CSP correspondante.

**Exercice:** abonnez un deuxième contrôleur à `saved`, en écrivant un autre chemin Data. Prédisez si les deux s'exécutent quand vous appuyez sur Publier. **Réponse:** les deux s'exécutent, dans l'ordre d'enregistrement ; chacun doit écrire son propre résultat. Un abonnement automatique ne s'abonne pas également au sujet de page ordinaire.

**Données d'exemple:** `04-publish_subscribe_data.tytx` fournit le Bag initial en Python et JavaScript. Les valeurs par défaut d'interface initialisent l'état de l'interface utilisateur ; les liaisons gèrent les modifications ultérieures.

</details>
