# Réutiliser un formulaire d'adresse

Ada souhaite que les colis soient envoyés à **Rome** et les factures envoyées à **Milan**. Remplissez ces villes. Modifiez la ville de livraison à **Turin**. Regardez les deux aperçus : l'un change et l'autre affiche toujours Milan.

Ouvrir **Code**. Le même assistant d'adresse construit les deux éditeurs. Chaque appelant donne à son formlet un **datapath**, différent — la branche où les liaisons relatives commencent. Le champ de ville lit et écrit donc soit la ville de livraison, soit la ville de facturation. Le point dans son chemin rend cet emplacement relatif à son propre formlet.

**Vérifiez votre compréhension.** Où ajouteriez-vous un code postal pour les deux adresses ? Ajoutez le champ une seule fois dans l'assistant. Les deux formulaires l'acquièrent et chaque instance conserve sa propre valeur.
