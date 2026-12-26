# Les grouplets dans les workflows d'édition réels

- [Intégration client : adapter les détails client](01-remote_fragment.md): Modifier le type de client, éditer les coordonnées et revenir au type précédent : son brouillon reste disponible.
- [Adresses de commande : réutiliser un éditeur deux fois](02-independent_instances.md): Éditer l'adresse de livraison d'une commande tandis que son adresse de facturation reste inchangée.
- [Visite de service : composer un dossier de site](03-nested_fragments.md): Éditer le contact du site, l'adresse et les notes d'accès, puis recharger la section composée sans perdre le brouillon.

Basé sur les tests hérités d'adresse/contact et de grouplet imbriqué. Chaque page inclut des méthodes @source Python complètes, un jumeau JS et des données d'exemple. Utilisez la version de développement core des grouplets correspondante. L'édition de brouillon n'implique pas la sauvegarde en base de données.

## Révision de commande avec cartes (g04)

Un dossier client/facture/livraison complet démontre les en-têtes groupletCard, les cases à cocher de révision indépendantes, l'effondrement imbriqué, tous les côtés d'en-tête, l'adresse partagée @source et une actualisation distante qui préserve le brouillon. Voir 04-order_cards.md.


## Pupitre d'expédition avec actions de carte (g05)

Un établi d'expédition complet ajoute des actions de menu d'en-tête personnalisées et un Effacer confirmé. Essayez l'effacement parent/imbriqué, Annuler et le verrouillage de facture ; inspectez la commande, la facture, le suivi et les états de pli/révision préservés. @source Python shipping_card et
shipping_address sont inclus dans le Code, avec une explication étape par étape.


## Remise client avec guides intégrés (g06)

Les formulaires client, livraison et adresse imbriquée complets incluent des guides Markdown significatifs. Les instructions de livraison nomment le contact/destination actuel via les données. Essayez l'ouverture au clavier, les guides sur les cartes repliées, le masquage et le rechargement tout en conservant le brouillon. Les trois méthodes @source Python requises sont incluses dans le Code.
