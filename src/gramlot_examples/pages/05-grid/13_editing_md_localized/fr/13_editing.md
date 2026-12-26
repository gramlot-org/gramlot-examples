<a id="ge-grid-10"></a>
# Édition · brouillons et validation

Une FrameGrid affiche 1 000 lignes résidentes dont les valeurs sont des Bags. Elle partage une session de formulaire avec l'entrée du nom du lot. Les contrôles de thème de galerie s'appliquent normalement.

1. Double-cliquez sur Quantité et tapez `-` sans compléter le nombre. Faites défiler
   puis revenez, puis rouvrez la cellule : le brouillon survit à la suppression de l'éditeur.
2. Appuyez sur Entrée `-3` et confirmez avec Entrée. La valeur tapée invalide reste dans les données de travail
   et la session bloque l'acceptation. Le défilement n'efface pas l'erreur. Utilisez `3`
   pour la corriger.
3. Appuyez sur Entrée `taken` dans Référence et confirmez. Le point de terminaison de validation en lecture seule attend
   1,5 secondes avant de rejeter la référence. Faites défiler pendant l'attente : en attente
   devient erreur même sans éditeur. La réouverture ne répète pas la requête.
   Appuyez sur Entrée `available` et attendez que la vérification se termine.
4. Accepter localement établit un nouvel instantané local. Restaurer ramène tous les champs
   et les lignes à cet instantané. Aucune sauvegarde de base de données n'est effectuée.

L'état de la session s'affiche au-dessus de la grille. Les brouillons incomplets, les vérifications en attente et les erreurs bloquent l'acceptation locale. La description et le nom du lot sont obligatoires. Les notes ont des hauteurs naturelles variables jusqu'à une limite de contenu de 96 px et utilisent l'éditeur multilignes ordinaire. Les entrées Data et Source, les règles de validation et l'état d'édition utilisent le noyau partagé ; il n'y a aucun défilement, entrée ou machinerie d'état de validation spécifiques à l'application.


Les boutons Erreurs et Modifications lisent cette même session. Modifications liste les valeurs d'origine → courantes en attente, y compris le nom du lot ; ce n'est pas un historique chronologique. Sélectionnez une entrée pour révéler sa cellule ou focus son entrée de formulaire. Les lignes filtrées ne sont pas silencieusement révélées en modifiant le filtre. Les rapports se mettent à jour lorsque les vérifications asynchrones se terminent même si leurs éditeurs sont démontés.

Dans un éditeur monoligne, Haut/Bas se déplace à la même colonne dans la ligne visible précédente/suivante, en conservant les brouillons et les erreurs de la session. Gauche/Droite déplace le curseur dans le texte ; sans sélection, Gauche au début ouvre la cellule éditable précédente et Droite à la fin ouvre la suivante, y compris les champs remplis. Les flèches Maj/Ctrl/Alt/Méta conservent le comportement de l'éditeur. Tab/Maj+Tab change de cellule éditable. Les notes et les contrôles de choix/date/heure conservent leur propre comportement de flèches. Essayez de laisser une quantité invalide avec Bas, en vous éloignant et en revenant par la liste des erreurs.


La première ligne contient une note de livraison sur douze lignes. Sa colonne déclare
`white_space='pre-wrap', max_height='96px', edit=dict(tag='textBoxArea')`. Faites défiler à l'intérieur de Notes avant de l'ouvrir, puis double-cliquez et faites défiler à l'intérieur de la zone de texte : les deux utilisent le même maximum de 96px, tout en préservant le texte complet. Augmentez la hauteur de la ligne avec sa poignée de redimensionnement d'en-tête de ligne : la note/l'éditeur délimité reste à 96px de hauteur. Les autres lignes restent à leur hauteur naturelle. Il s'agit d'un comportement de colonne fondamental, non d'un CSS spécifique à la page ou d'un câblage d'événement d'entrée/défilement.


Vérification complète : **Tester la cellule non ouverte** met une quantité négative dans la ligne 801 sans l'ouvrir. Cliquez **Accepter localement**: la validation couvre toutes les 1 000 lignes, signale cette cellule et refuse l'acceptation. Sélectionnez l'erreur pour ouvrir et corriger la cellule, puis confirmez à nouveau. Le filtre de grille normal ne réduit pas la couverture de validation.

Le gestionnaire Logic nommé attend `formState.validate()` avant `accept()`. Les vérifications utilisent la session partagée et les politiques d'entrée déclarées ; aucun éditeur n'est construit pour les cellules non ouvertes. Le point de terminaison de démonstration retarde la valeur réservée `taken` de 1,5 secondes ; les autres valeurs sont retournées immédiatement afin qu'une analyse complète reste pratique. Toutes les lignes applicables sont vérifiées à distance ; ce n'est pas un cache de résultats ou une sauvegarde DB.
