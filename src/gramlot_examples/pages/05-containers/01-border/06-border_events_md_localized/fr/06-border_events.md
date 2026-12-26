# Événements de bordure et contrôleurs

**Essayez ceci:** Ouvrez ou fermez un tiroir et redimensionnez une région. Comparez les compteurs d'événements et les charges utiles pour voir les notifications reçues par les contrôleurs.

Supposons que vous souhaitiez un petit message d'état chaque fois que quelqu'un ferme un panneau. Vous ne devriez pas avoir besoin de surveiller le HTML du navigateur ni d'écrire un deuxième gestionnaire de clic pour le tiroir. Le conteneur peut annoncer la modification, et votre page peut écouter.

Ces annonces sont des **événements**. Un **dataController** est une petite portion de logique de page qui s'exécute lorsqu'un événement auquel il est abonné arrive. Ici, les contrôleurs transforment les événements du tiroir et du séparateur en compteurs et en messages lisibles.

## Essayez-le

Fermez Filtres et regardez **Événements de visibilité**. Le compteur augmente et le message indique que la région de gauche est fermée. Ouvrez-la à nouveau : vous recevez une autre modification.

Faites glisser le séparateur de gauche ou du bas lentement, ou concentrez-vous sur l'un et utilisez les touches fléchées. Le panneau suit votre geste immédiatement, mais **Les redimensionnements terminés** changent lorsque vous finissez de faire glisser. C'est utile si votre application souhaite réagir à la taille finale plutôt qu'à chaque petit mouvement.

Utilisez **Masquer les filtres de données**. La région disparaît et le rapport de visibilité se met à jour aussi. Un événement décrit une modification de l'interface, pas seulement un clic de souris particulier. Décochez-la pour restaurer la visibilité ; la préférence d'ouverture ou de fermeture propre du tiroir est un paramètre distinct.

## Lecture des détails supplémentaires

Le texte structuré sous chaque message est la **charge utile**: de l'événement, les détails envoyés avec l'annonce. Pour la visibilité, recherchez la région et si elle est ouverte. Pour le redimensionnement, comparez la taille précédente avec la nouvelle taille. Vous n'avez pas besoin de mémoriser l'objet entier.

## Connexion de votre propre contrôleur

Le volet Filtres a un nodeId de eventFilters. Le subscribe_eventFilters_closable_change paramètre du contrôleur écoute son annonce de visibilité. L'autre abonnement s'appelle eventWorkspace, le conteneur, et splitter_resize, son événement de redimensionnement terminé.

Lisez le nom en trois parties : s'abonner, l'identité du composant et l'événement. Le contrôleur reçoit les détails et écrit son résultat dans Data. Les compteurs à l'écran se mettent ensuite à jour grâce aux liaisons normales.

Aucun événement n'est comptabilisé du seul fait du chargement de la page. Essayez une action et observez le résultat : c'est une conversation entre les composants existants, non un remplacement de leur comportement normal.

**Données exemple:** `06-border_events_data.tytx` fournit le Bag initial en Python et JavaScript. Les valeurs par défaut de l'interface initialisent l'état de l'interface utilisateur ; les liaisons gèrent les modifications ultérieures.
