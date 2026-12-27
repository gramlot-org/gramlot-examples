# Liaison Bag bidirectionnelle

Deux nœuds dataBinder mappent server.order vers view.order et view.mirror. L'initialisation du snapshot précède les modifications en direct.

1. Changez la première quantité à 5 et quittez le champ : la seconde devient 5 et le total devient 62,50.
2. Changez la deuxième quantité à 3 : la première suit et le total du serveur devient 37,50.
3. Entrez -1 : le contrôleur écrit un statut d'erreur, préservant le total valide précédent.
4. Entrez 4 pour récupérer.

Le PageStore séparé construit sa recette dans main. Son dataController réagit à order.quantity et écrit le total et le statut. Aucun dataSetter, calcul client ou RPC n'est nécessaire. Le binder à l'origine est exclu de l'écho de modification ; l'autre binder le reçoit.
