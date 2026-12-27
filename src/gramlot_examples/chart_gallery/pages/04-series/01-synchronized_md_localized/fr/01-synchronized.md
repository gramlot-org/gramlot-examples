# Graphiques synchronisés

Lisez deux mesures à la même seconde avec un curseur X partagé.

## Essayez

Déplacez-vous sur le graphique supérieur jusqu'à la seconde 6. Le graphique inférieur suit à la même position X. Lisez 16 m/s et 89 W sur leurs échelles séparées. Choisissez **Séparé** et déplacez-vous à nouveau. Choisissez **Lié** pour restaurer le suivi.

## Comment ça fonctionne

Les deux vues lisent les mêmes lignes. La première lie ses options de moteur à `^.options`, la seconde à `^.peer`. Le sélecteur change uniquement `.peer.syncKey`. Les clés correspondantes lient les curseurs X. Chaque graphique conserve sa propre échelle Y.
