# Changer de pages dans une même pile

**Essayez:** Utilisez le curseur au-dessus de la pile pour visiter une démo, la modifier et y revenir plus tard. Il y a une pile centrale unique ; une page visitée conserve son état.

Un **stackContainer** contient plusieurs panneaux mais n'en affiche qu'un seul à la fois. Contrairement à un tabContainer, il n'ajoute pas d'onglets. Ici, un curseur se trouve au-dessus d'une pile centrale : chaque démo a un iframe et un ensemble de Data, sans miniature séparée.

## Essayez

Déplacez le curseur et arrêtez-vous sur une démo. Après 350 millisecondes, la vue centrale et son titre basculent vers cette démo. Pendant que vous déplacez le curseur, la démo précédente reste visible.

Faites glisser rapidement le curseur sur plusieurs entrées. Seul le choix sur lequel vous vous arrêtez se charge ; les démos ignorées ne se lancent pas en arrière-plan.

Choisissez une démo avec un champ de texte. Entrez quelque chose, visitez une autre démo, puis revenez. Votre modification est toujours là : la pile a masqué la page sans la recharger. Le curseur reste au-dessus de la démo en pleine largeur même sur les écrans étroits.

## Une pile, une instance par démo

La région supérieure du borderContainer contient le titre et le curseur. Son centre contient le seul stackContainer. Chaque panneau déclare son iframe avec l'URL fournie par l'hôte. Gramlot attend que le panneau apparaisse pour la première fois avant d'attribuer l'URL au navigateur. Le carrousel s'exclut lui-même pour éviter l'imbrication récursive.

Chaque iframe déclare `src_wrapper="data"` pour charger les Data initiales de l'exemple sans les onglets de la galerie. La valeur par défaut `lazy=True` garde les panneaux non visités inactifs.

Les panneaux visités restent montés afin que leurs Data et modifications survivent aux changements de sélection. Un seul panneau est visible ; visiter une autre démo ne crée pas une deuxième copie d'un panneau existant.

## Comment fonctionne la pause

Le curseur écrit `.panel`, par défaut zéro. Un dataController surveille cet index avec `_delay=350`, recherche la clé et le titre, puis met à jour `.active` et `.activeCaption`La pile lie `selectedPage` à `.active`.

C'est **l'anti-rebond**: attendre que l'utilisateur s'arrête, puis agir sur son choix final. Cela garde la page actuelle visible pendant que le curseur se déplace et évite de charger les démos que l'utilisateur ne fait que survoler.

## Sélection initiale

Deux définisseurs de données sélectionnent la première démo et son titre. Le curseur commence à zéro. Chaque leçon possède ses propres Data et l'iframe gère son premier chargement.
