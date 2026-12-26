# Cartes de commande

Préparer une commande de douze projecteurs d'atelier : confirmer le contact client, vérifier l'adresse de facturation et organiser la livraison à l'atelier. Chaque carte délimite clairement un groupe de champs connexes. Son en-tête reste accessible quand les champs sont repliés. Le résumé ci-dessous suit toujours les mêmes Data.

## Essayer le flux complet

1. Changer le nom du client ; le titre de sa carte et le résumé se mettent à jour ensemble.
2. Corriger la ville de l'atelier et les instructions de déchargement. L'adresse de facturation reste
   inchangée car chaque carte possède son propre chemin d'accès aux données.
3. Cocher **Vérifié** dans chaque en-tête client, facture et livraison après vérification
   de cette section. La légende est déclarée avec `checkboxLabel="Reviewed"`.
   Le compteur signale les trois sections vérifiées. La case à cocher externe Livraison vérifiée
   édite le même état que l'en-tête de livraison.
4. Replier l'adresse de l'atelier, puis son parent livraison. Rouvrir le parent : l'adresse
   reste repliée. Entrée ou Espace active le chevron. Cliquez sur le
   titre pour déplier la carte. La case externe de repli de la livraison fonctionne aussi.
5. Rechargez les cartes de commande. Source est récupérée à nouveau. Les brouillons, les marques de révision et les
   états de repli sont restaurés depuis Data. Le repli seul ne déclenche aucune requête.

## Source et propriété

`order_cards` retourne la carte client avec des champs créés et deux cartes adresse/livraison remplies à distance. `order_delivery_fields` compose la carte d'atelier imbriquée. `order_address_fields` est réutilisé pour la facturation et l'expédition. Toutes les
`@source` définitions Python se trouvent dans Code, avec une page JavaScript équivalente.

L'en-tête client est en haut ; l'en-tête de facture est à gauche et l'en-tête de livraison à droite. Les en-têtes latéraux repliés s'arrangent en ligne. `title` utilise un binding ordinaire ; aucun modèle de titre spécifique à la carte n'est nécessaire. `collapsed` et `checkbox`
utilisent des pointeurs ^ inscriptibles, relatifs au chemin d'accès aux données de chaque carte. Les paramètres en lecture seule/littéraux n'acquièrent pas d'état local distinct. Les données d'exemple sont initialisées par le `_data.tytx` compagnon du même nom standard.

## Référence et portée héritées

Basé sur `projects/gnrcore/packages/test/webpages/gnrwdg/test_grouplet_card.py`, en particulier test_0_plain, test_3_sides, test_4_bound_state et test_5_nested, plus
`gnrjs/tests/grouplet_card.test.js` et `gnrpy/tests/web/grouplet_card_test.py`. Contrairement aux chemins d'état hérités relatifs à l'appelant, tous les paramètres de carte suivent la résolution ordinaire du chemin d'accès Gramlot. Utilisez boolean collapsible/collapsed, pas « closed ».

Les marques de révision sont une liste de contrôle locale, non pas une validation ou une validation de base de données. Cet incrément n'inclut pas encore menu/Clear, la documentation intégrée, useForm, l'enregistrement automatique ou le chargement du profil de ressource. Ce sont des incréments planifiés séparés.
