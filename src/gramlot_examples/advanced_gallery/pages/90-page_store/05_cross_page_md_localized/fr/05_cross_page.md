# Publier sur une autre page

L'expéditeur est une fenêtre enfant connectée. Le destinataire est une iframe sœur avec son propre PageStore. Les deux appartiennent au même propriétaire et partagent le socket de la galerie.

1. Ouvrir **Ouvrir la fenêtre expéditeur**.
2. Copier **Cet ID de page** depuis l'iframe destinataire vers celle de l'expéditeur
   **Publier sur une autre page → ID de page destinataire** champ.
3. Dans l'expéditeur, entrez client 1 et cliquez **Charger sur la page destinataire**.
   Le destinataire affiche Mario Rossi. L'expéditeur affiche **Accepté**, mais son propre
   enregistrement et statut restent inchangés.
   **Publié par la page** dans le destinataire affiche l'ID de page de la fenêtre expéditeur.
4. Envoyer la clé 99 : la publication est acceptée, tandis que le contrôleur du destinataire
   écrit **Client introuvable** dans son Bag et préserve l'enregistrement précédent.
5. Remplacez l'ID destinataire par un ID inexistant : l'expéditeur affiche un refus.
   Restaurez l'ID valide et envoyez la clé 2 pour vérifier que la connexion reste utilisable.

Le descripteur existant sélectionne le store distant :

```javascript
gramlot.publish(
    {topic: 'load_customer', server: true, pageId: targetPageId},
    {pkey}
);
```

Le transport préserve le pageId de l'expéditeur séparément du targetPageId. La réponse d'acceptation/erreur retourne à l'expéditeur ; les changements d'enregistrement/statut/erreur atteignent le destinataire via son binder. Le serveur vérifie la propriété avant de dispatcher la publication.

Le contrôleur souscrit reçoit l'expéditeur validé séparément de la charge utile :

```python
def load_customer(self, node, pkey, *, _subscription_metadata):
    sender_page_id = _subscription_metadata["pageId"]
    customer = self.data.get_node("customer")
    customer.set_attr({"status": "loading", "sender_page_id": sender_page_id})
    # Read the record and write the result to customer.record.
```

L’exemple affiche customer?sender_page_id via son binder ordinaire. Les métadonnées identifient l'enfant qui a publié, pas sa fenêtre primaire ni le destinataire. Une charge utile client ne peut pas remplacer ce contexte fourni par le serveur.

L'entrée destinataire est une aide pédagogique explicite, pas une credential de propriétaire. La limite de propriétaire s'applique également aux connexions primaires indépendantes. Les destinations inconnues, expirées et sans propriétaire partagent le même refus pour éviter de révéler l'existence de la page d'un autre propriétaire.


Après le chargement de l'enregistrement, le contrôleur serveur publie de retour vers l'expéditeur :

```python
self.publish(
    "customer_loaded", {"pkey": pkey, "record": record},
    page_id=_subscription_metadata["pageId"],
)
```

L'expéditeur a un contrôleur de navigateur ordinaire souscrit à ce sujet :

```python
pane.dataController(
    """
    this.SET('.notification.record', record);
    this.SET('.notification.pkey', pkey);
    this.SET('.notification.sender', _subscription_metadata.pageId);
    """,
    subscribe_customer_loaded=True,
)
```

**Événement serveur** affiche cette branche de notification séparée. L'enregistrement client lié de l'expéditeur reste intact. Cet événement est indépendant de l'acceptation initiale et des mises à jour du binder du destinataire ; il utilise le même socket primaire. La clé 99 n'émet pas customer_loaded événement, donc la notification précédente persiste. La publication inverse met en file d'attente la livraison ; elle n'attend pas les abonnés du navigateur.


**Événement serveur — ID PageStore** dans la fenêtre enfant doit correspondre **Cet ID de page**
de l'iframe destinataire. Le serveur génère metadata.pageId à partir du PageStore qui exécute publish ; le pageId externe de l'événement reste la destination du navigateur. Le contrôleur lit _subscription_metadata, indépendamment des champs de charge utile.
