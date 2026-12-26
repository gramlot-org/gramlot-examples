<a id="ge-grid-09"></a>
# Grille flottante · redimensionner et faire défiler

Le volet flottant s'ouvre avec 1 000 enregistrements déjà dans un Bag résident. Son centre utilise une disposition flex avec un remplissage de 5 px sur les quatre côtés. FrameGrid remplit l'espace restant sans hauteur fixe. Sa propre région supérieure contient la barre d'outils de recherche ; son centre contient la Grid. Le volet flottant n'a pas de barre d'outils de contenu distincte. La fenêtre et la grille utilisent les composants partagés, sans gestionnaires de redimensionnement ou de défilement spécifiques à l'exemple.

1. Faites glisser le coin inférieur droit de la fenêtre pour la rendre plus courte et plus haute. La barre d'outils de recherche
   et les en-têtes de colonne restent au-dessus du corps qui défile.
2. Élargissez la fenêtre et inspectez les notes de livraison multiligne. Rétrécissez-la à nouveau :
   les largeurs de colonne déclarées restent, avec défilement horizontal si nécessaire.
3. Faites glisser le bord inférieur d'un numéro de ligne pour agrandir cette ligne. Redimensionnez la fenêtre,
   faites défiler et revenez : cette ligne conserve sa hauteur manuelle.
4. Mettez le focus sur le corps qui défile et appuyez sur Fin pour atteindre **R1000**, puis Accueil pour revenir.
   Seules les lignes visibles et une marge sont montées.
5. Rechercher **R0999**, effacez le filtre, puis triez une colonne. Fermez et rouvrez le
   volet flottant : la grille conserve son affichage et ses hauteurs de ligne.

La poignée de redimensionnement accepte aussi les touches fléchées (10 pixels, ou 1 avec Maj). Les hauteurs de ligne naturelles invisibles sont estimées jusqu'à leur mesure ; l'étendue de la barre de défilement peut s'ajuster au fur et à mesure que les lignes entrent dans la zone d'affichage. Les données restent entièrement résidentes.
