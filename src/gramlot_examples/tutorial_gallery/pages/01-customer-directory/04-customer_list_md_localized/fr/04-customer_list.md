# Parcourir l'annuaire client

L'annuaire contient désormais plusieurs clients. Sélectionnez **Ada**, puis sélectionnez **Lin**. La grille affiche la ville d'expédition. Lisez la ville de facturation dans le formulaire de détail et vérifiez qu'elle a changé de **Milan** à **Oslo**.

Le Data Bag initial contient une ligne par client. La grille lit cette collection et publie les valeurs de la ligne sélectionnée vers une branche Data distincte. Le formulaire de détail lit depuis cette branche. Il peut afficher un champ comme la ville de facturation même si ce champ n'a pas de colonne dans la grille.

**Vérifiez votre compréhension.** Où ajouteriez-vous un quatrième client ? Ajoutez une ligne à la collection initiale avec les trois mêmes champs. Les colonnes et le formulaire peuvent rester tels quels. Ce détail est une lecture de la ligne sélectionnée ; modifier et enregistrer un enregistrement de base de données implique une décision d'application distincte.

Pour les options de grille natives, continuez dans **Base → Grille**. Pour les clients stockés sur le serveur, continuez dans **Avancé → Enregistrement DB → Enregistrement client**.
