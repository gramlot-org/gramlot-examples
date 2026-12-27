# Modification de client dans plusieurs fenêtres

Les pages iframe directes et imbriquées ainsi que les fenêtres connectées utilisent leurs propres PageStores, avec un seul WebSocket physique dans la galerie principale. Chaque page peut lire et enregistrer.

Choisissez le même client dans **Client à charger** dans le cadre direct et dans une fenêtre connectée. Modifiez son nom et enregistrez dans la fenêtre, puis rechargez dans le cadre pour voir la valeur validée. Répétez l'opération à partir du cadre imbriqué. Une page n'écrase pas le brouillon d'une autre page lors de son enregistrement : les modifications de base de données deviennent visibles après rechargement. Le dernier enregistrement réussi l'emporte ; cet exemple ne fournit pas de synchronisation automatique ni de résolution de conflits entre brouillons. La fermeture d'un parent ferme les fenêtres descendantes connectées.
