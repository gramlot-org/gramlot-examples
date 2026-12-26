# Guides de fiches

Un nouvel opérateur reprend la commande de l'atelier Nord pour douze luminaires. La fiche client identifie qui peut approuver les modifications ; les fiches d'adresse de livraison et imbriquées spécifient quand et où les marchandises doivent arriver. Un résumé de remise en direct suit le brouillon.

## Essayer le flux de travail complet

1. Ouvrir **Guide pour North Workshop Ltd** en utilisant le bouton d'information. Lisez les
   conseils sur le contact achats, l'e-mail et le téléphone, puis fermez avec Échap.
2. Changer le contact en **Sam Taylor** et la ville de livraison en **Bath**.
3. Ouvrir **Guide pour Plan de livraison**. Ses paragraphes destination-actuelle et contact
   utilisent ces valeurs, suivis de la liste de contrôle de réservation de transporteur.
4. Marquer Livraison **Examinée**, la replier, puis ouvrir son guide à partir de l'
   en-tête conservé. La lecture des instructions ne développe pas la fiche ni ne modifie le brouillon.
5. Développer livraison et ouvrir **Guide pour Adresse de l'atelier**. Il explique les six
   champs de destination et donne un exemple significatif de portail/quai de chargement.
6. Désactiver **Afficher le guide de livraison**: le guide vide n'a pas de bouton d'information.
   Le restaurer et recharger les fiches. Les modifications, les marques de révision et les états de repli persistent.

Les guides client et adresse sont des valeurs Markdown dans `06-card_guides_data.tytx`. Chaque fiche utilise `doc="^.guide"` relatif à son propre chemin de données, tenant le contenu du document exemple en dehors des déclarations Python et JavaScript. Le guide de livraison est une valeur Data produite par une dataFormula ordinaire à partir du client, de la destination et du contact ; doc="^.guide" la suit. Il n'y a pas de langage de modèle de fiche distinct ou doc_kw fusion implicite. Si ces valeurs Data changent tandis que la fenêtre contextuelle est ouverte, son contenu se met à jour sans modifier les données métier.

## Source et portée

Python @source guided_cards construit les fiches client et livraison ;
guided_delivery fournit les champs de livraison et la fiche imbriquée ; guided_address
fournit le formulaire d'adresse complet. Les trois sont affichés en Code avec des jumeaux JavaScript. Ouvrir/fermer un guide ne fait aucun RPC. Le bouton d'information est un bouton natif ; Entrée/Espace l'activent, Échap ou Fermer retourne le focus, et les clics externes le ferment.

Cet increment affiche du Markdown en lecture seule dans la page. Le code HTML brut est affiché sous forme de texte et les schémas d'URL non sûrs sont rejetés par le moteur de rendu Markdown partagé. L'archive partagée des adresses de documentation, sections de manuel, notes modifiables, langues et permissions reste une ressource distincte increment Kajenn explicitement sélectionnée par le propriétaire. Aucune archive, édition ou persistance d'enregistrement client n'est simulée ici.
