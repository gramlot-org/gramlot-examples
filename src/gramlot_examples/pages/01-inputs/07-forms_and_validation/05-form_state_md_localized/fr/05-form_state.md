# État du formulaire

Un formlet arrange les champs. `form=True` donne à leur portée Source un cycle de vie de formulaire local. Le formulaire le plus proche possède la ligne de base et les registres ; les liaisons relatives maintiennent le bloc réutilisable.

1. Modifier **Mario** en **Luigi** et quitter le champ : **changé**, jaune.
2. Tapez **Mario** à nouveau : **ok**, vert. Il n'y a aucun changement net à enregistrer.
3. Effacer le nom ou entrer un montant **-3**: **erreur**, rouge. Les données actuelles contiennent cela
   valeur saisie même si elle échoue la validation.
4. Entrez **-** comme montant ou **pas une date** comme date. Source conserve l'inachevé
   texte ; Data conserve le dernier nombre/date saisi. L'enregistrement reste indisponible.
5. Entrez le code **pris** et quitter le champ : L'enregistrement reste bloqué pendant le contrôle distant
   , puis le champ affiche le rejet. Un code disponible l'efface.
6. **Enregistrer localement** accepte l'instantané valide actuel. **Restaurer** le restaure
   sans recréer les contrôles. Le rechargement abandonne cet instantané local.

`this.formState.registers` contient la ligne de base, les changements, les erreurs, les éléments en attente et les brouillons Bags sur la Source du formulaire. Un changement conserve sa valeur de ligne de base, pas seulement la dernière frappe. `formStatus` est un sujet auto-porteur portant un résumé dérivé. Cet exemple projette ce résumé dans `ui`, en dehors `record`, donc les changements d'interface utilisateur ne sont pas des modifications de formulaire.

Ceci est un exemple de cycle de vie GUI, pas une persistance de base de données. L'annulation/rétablissement, les magasins de formulaires imbriqués et l'accusé de réception de sauvegarde du serveur appartiennent aux incréments ultérieurs.
