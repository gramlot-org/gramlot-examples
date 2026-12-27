# Charger et enregistrer un client

La clé de demande est liée à `request.pkey` sur le PageStore. Son contrôleur lit
`app.customer` par `self.db()` et place l'enregistrement dans `customer.record`. Le nœud client porte `pkey` et `status` attributs. L'enregistrement publie
`save_customer`; son contrôleur valide le brouillon, met à jour Asqueel et valide.

La page s'ouvre avec un client déjà chargé. Lorsque le PageStore démarre, son
`_onStart` contrôleur lit les 20 premiers clients par clé, les propose par nom dans
**Client à charger**, et place la clé du premier nom dans `request.pkey`. Choisissez un autre nom pour le charger, ou tapez une clé dans **ID client à charger**.

Sur la galerie publique, l'hôte mappe `app.customer` à `invc.invc_customer` dans
**test_invoice_pg_xl**; `name` mappe à `account_name`. Les clés sont des chaînes de 22 caractères comme `UOoM_JZuPLyFcrTUxRxEIQ`. Il s'agit d'enregistrements de démonstration inventés partagés avec les grilles de base de données. L'enregistrement des modifications met à jour le nom et l'e-mail de ce client.

Une recherche échouée préserve l'enregistrement précédent et l'ID chargé. L'enregistrement utilise cet ID chargé, pas une clé de demande infructueuse. Un nom ou un e-mail vide est rejeté. Corrigez-le et enregistrez à nouveau : le brouillon reste disponible après une erreur.

Le lanceur SQLite autonome optionnel amorce les clés **1** et **2**. Il s'agit d'une fixture locale, pas de la base de données utilisée par la galerie publique.

La publication reconnaît l'acceptation ; `saved` dans le Bag confirme la validation. Recharger lit à nouveau la base de données. Il s'agit d'une base de données de démonstration dédiée, non un framework d'autorisation d'application ou de résolution de conflits collaboratifs.

Chargez le même client dans une autre frame ou une fenêtre connectée. Enregistrez ici, puis rechargez là : les deux utilisent la même base de données, tandis que chaque PageStore conserve son propre brouillon. La dernière enregistrement réussi gagne.
