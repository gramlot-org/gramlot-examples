# Parcourir les factures clients

L'arborescence liste jusqu'à 25 clients ayant des factures, triés par nom. Chaque client apparaît une seule fois, même s'il a plusieurs factures. Ouvrez un client, puis l'une de ses factures. Développez une ligne pour voir son produit. Comparez deux factures pour voir quelles lignes appartiennent à chacune. L'arborescence lit les enregistrements de PostgreSQL au fur et à mesure que vous ouvrez ses branches.

Ouvrir **Code → Logic** pour suivre deux types de relation. Un client peut avoir plusieurs factures et une facture peut avoir plusieurs lignes. Pour les deux, `relManyResolver` utilise l'ID parent. Une ligne fait référence à un seul produit. Ici `relOneResolver` lit `product_id` quand vous ouvrez la ligne. Par exemple, « Ligne 2 · Quantité 79 » signifie 79 unités du produit affiché dessous.

Cette arborescence en lecture seule affiche une relation par ligne. Le serveur vérifie le chemin complet avant de retourner un produit. Les produits sont des feuilles.
