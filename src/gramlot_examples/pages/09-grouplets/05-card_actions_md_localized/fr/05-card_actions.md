# Actions de carte

Gérez la livraison de la commande SO-1042, douze lampes d'atelier pour l'atelier nord. L'aperçu de la commande et de la facture fournit du contexte ; la carte de livraison groupe le contact, la fenêtre horaire et les instructions de déchargement, avec un éditeur d'adresse imbriqué. L'exposé de répartition suit les mêmes données que vous modifiez.

## Essayez le flux de travail complet

1. Ouvrez **Actions** sur Modalités de livraison. Choisissez **Livraison le matin** et voyez
   la fenêtre, les instructions et le changement de statut. **Préparez une note de contact** utilise le
   contact/téléphone actuel et affiche une note dans l'exposé ; elle n'envoie rien.
2. Modifiez la ville de l'adresse. Cochez **Vérifiée** et fermez Adresse de livraison.
3. Choisissez **Effacer** sur Modalités de livraison, puis **Annuler**. Chaque champ reste inchangé.
4. Choisissez Effacer à nouveau et **Confirmer**. Le contact, le téléphone, la fenêtre, les instructions
   et l'adresse imbriquée deviennent vides, y compris les champs à l'intérieur d'une carte fermée.
5. Vérifiez que la référence de commande, l'adresse de facturation, la référence de suivi, la note d'action
   et l'état de fermeture/vérification restent inchangés. Même le champ de référence de commande modifiable à l'intérieur
   de la carte est conservé : sa liaison pointe en dehors de la portée des données de la carte.
6. Cochez **Commande facturée — verrouiller Effacer**. Effacer est désactivé sur les deux menus de carte ;
   les autres actions de menu restent utilisables. Décochez pour l'activer à nouveau.
7. Entrez à nouveau une adresse, puis utilisez l'Effacer de la carte d'adresse imbriquée elle-même : seule la
   destination s'efface. **Rechargez les cartes d'expédition** conserve les données actuelles.

## Source et propriété

Python `@source shipping_card` déclare la carte, ses entrées ordinaires `menu()`/`menuline`
et une carte imbriquée. `@source shipping_address` fournit les six champs d'adresse. Les deux méthodes sont incluses dans le code, avec des définitions JavaScript correspondantes. Le mécanisme distant existant charge ces fragments ; la fermeture n'envoie pas d'appel RPC.

`delitem="^.canClear"` active l'entrée Effacer intégrée. Une dataFormula dérive ce booléen de la case à cocher de facture. L'omission/null masque Effacer ; false le désactive. Les entrées d'en-tête personnalisées sont créées en tant que menu contextuel direct unique. Les menus plus profonds dan le corps conservent leur comportement ordinaire.

Effacer utilise la boîte de dialogue de confirmation partagée et écrit null uniquement par des pointeurs
`value` accessibles en écriture dans le sous-arbre de données résolu de la carte. Elle ne remplace pas le Bag ni ne lit les valeurs des entrées du navigateur. Les pointeurs externes, `=` lire les liaisons de données, les pointeurs transformés et les données non-champ sont conservés. Un verrou acquis lors de la confirmation, du retrait de la carte ou d'un remplacement de corps distant annule l'effacement en attente. Ce sont des actions de brouillon local, sans comportement d'enregistrement ou de suppression de formulaire/base de données.
