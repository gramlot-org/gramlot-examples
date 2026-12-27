<a id="ge-db-grid-cached-01"></a>
# Asqueel uniquement · lignes de facture en cache

La grille lit les lignes de facture jointes aux clients, factures et produits depuis la copie locale XL Base. Choisissez jusqu'à 500 000 lignes ; l'fixture en contient 410 429.

Jusqu'au seuil affiché dans la grille, la sélection se charge complètement. Au-delà, Asqueel matérialise un snapshot numéroté dans son schéma de cache. Le navigateur ne conserve normalement que 200 lignes. Les demandes de défilement ouvrent une autre fenêtre ; les réponses remplacent le petit Bag. Les en-têtes et les numéros de ligne décrivent le total du serveur.

Cliquez sur un en-tête de colonne pour trier ; cliquez de nouveau pour inverser l'ordre. Maj+clic sur un autre en-tête ajoute un critère. Les flèches et les chiffres indiquent la direction et la priorité. La recherche nécessite que tous les mots apparaissent dans les colonnes de texte ; elle s'exécute sur le serveur et est différente de la searchOn numérique/date dactylographiée. Les deux réinitialisent le défilement au début.

Les chronométrages indiquent le nombre, la matérialisation, la première fenêtre prête, la lecture de la fenêtre serveur, le défilement jusqu'à prêt, la recherche serveur, la recherche jusqu'à prêt et le tri serveur. Le client prêt exclut le rendu ; le total de recherche inclut le délai d'attente de 200 ms. La latence de la première fenêtre n'est pas le temps complet de transfert de sélection. La leçon JSONL reste disponible pour les sélections résidentes complètes.

Le cache est par page et nettoyé à la fermeture ; Reload reconstruit le snapshot. Une sortie serveur abrupte nécessite un nettoyage de cache explicite. Les hauteurs de lignes non chargées sont estimées. Cette expérience désactive le redimensionnement/réorganisation manuel des lignes et n'a pas de modifications.

## Explorez la même sélection par groupe

Choisissez 1 000 lignes et ouvrez **Vue groupée** sur la gauche. Sélectionnez un état pour voir ses lignes de facture. Fermez le panneau pour effacer le filtre de branche. Choisissez **Plat**, faites glisser un en-tête de date de la grille principale vers la grille groupée et choisissez année et mois. Faites glisser un montant numérique et choisissez **Somme**.
Déplacez le mois avant l'état, basculez vers **Hiérarchique** et développez un mois. Utilisez le menu des paramètres de la grille groupée pour enregistrer le plan dans ce navigateur. Les petites sélections en dessous du seuil de cache n'affichent qu'un résumé.
