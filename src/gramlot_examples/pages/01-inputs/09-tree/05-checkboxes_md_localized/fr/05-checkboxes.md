# Cases à cocher d'arborescence

## Essayez

1. Cochez **Documents** avant de l'ouvrir. Les enfants chargés héritent de la coche ;
   **Catalogue (lazy)** l'enregistre sans demander ses enfants pour le moment.
2. Développer **Documents**, puis **Catalogue (lazy)**. Le point de terminaison est appelé maintenant :
   **guide** et **référence** arrivent déjà cochés.
3. Décochez **guide**. Le parent affiche une coche partielle. Regardez **Chemins cochés**
   changer sans écrire un gestionnaire d'événement.
4. Cliquez **Effacer les coches** pour écrire une chaîne vide au binding. **Obligatoire (verrouillé activé)** reste coché ;
   **Indisponible (verrouillé désactivé)** reste décoché. Aucune case à cocher ne peut être modifiée.

## La déclaration

`storepath` pointe vers le Sac de données contenant les nœuds. `checkedPaths` est un binding bidirectionnel : l'arborescence écrit des chemins séparés par des virgules relatifs à ce Sac, et une application peut changer la même valeur Data pour mettre à jour les coches.

La `checkedPaths` liste est la seule source des coches : chaque dessin les calcule à partir du texte à l'adresse, donc modifier le texte change les coches et le vider efface chaque coche modifiable. `checkChildren=True` vérifie les descendants d'un chemin coché. La valeur par défaut est déjà true ; elle est explicite ici pour rendre la leçon lisible. Avec false, chaque nœud est indépendant. Cocher un parent ne récupère pas avidement ses enfants non résolus. Développer Catalogue évalue son `dataRemote`
résolveur ; les enfants arrivants suivent la liste. Le Sac en cache est réutilisé à la réouverture. Cocher directement une branche non résolue peut aussi démarrer son résolveur.

Le Sac d'exemple dans `05-checkboxes_data.tytx` fournit les légendes. Seul l'attribut de nœud `checked='disabled:on'` ou `'disabled:off'` fixe une coche que les clics et la liste ne changent pas ; ces nœuds verrouillés ne sont pas inclus dans `checkedPaths`. Avec `checkChildren` la liste contient les nœuds cochés sans enfants chargés, donc une branche non résolue se représente elle-même jusqu'à ce que ses descendants chargés la remplacent. Une branche avec enfants chargés cochés et décochés a une coche mixte.

Le point de terminaison Python fournit uniquement le Sac lazy. Le composant gère la propagation, les coches partielles et le binding ; l'exemple ne nécessite aucun comportement JavaScript personnalisé.

Une valeur initial ou mis à jour vide de `checkedPaths` efface les coches modifiables, en préservant
`disabled:on` et `disabled:off`. Nommer un chemin désactivé dans le binding laisse également son état verrouillé inchangé.
