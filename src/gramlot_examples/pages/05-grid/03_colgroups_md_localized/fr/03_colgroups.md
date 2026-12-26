# Groupes de colonnes et hauteurs de lignes

Groupez les colonnes, affichez des notes multiligne et redimensionnez les lignes individuellement.

## Essayez

Faites glisser un bord de colonne ou un bord de numéro de ligne. Déplacez les colonnes entre les positions visuelles : elles conservent leur appartenance au groupe.

## Consultez le code

`struct().colgroup(...)` déclare les groupes de colonnes nommés. Les couleurs utilisent des variables de thème. La colonne de notes utilise `white_space='pre-wrap'`. `rowHeaders=True` génère les numéros de ligne ; `rowResize=True` permet les changements de hauteur individuels. Faites glisser un bord de colonne pour modifier sa largeur dans la structure Data, ou faites glisser une colonne pour la déplacer ; son appartenance au groupe d'origine est conservée. Faites glisser le bord inférieur d'un numéro de ligne pour modifier la hauteur ; double-cliquez pour la réinitialiser.

Le `_data.tytx` fournit les lignes d'exemple. Les cellules sont en lecture seule. Utilisez les paramètres de la galerie pour comparer les thèmes et le mode clair/sombre. Le rechargement restaure les données d'exemple ; ces exemples ne sont pas enregistrés sur un serveur.
