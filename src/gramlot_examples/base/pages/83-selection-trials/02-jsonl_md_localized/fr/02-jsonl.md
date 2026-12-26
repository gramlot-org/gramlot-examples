<a id="ge-db-grid-05"></a>
# Essai de sélection · JSONL / HTTP

JSONL est le chemin de sélection complète sélectionné pour cette leçon et la facture flottante Grid. Les itérateurs TYTX préservent les Dates et les Décimales tandis que le navigateur construit un Bag isolé. Seul un reçu d'achèvement valide publie la nouvelle sélection. Les demandes annulées, échouées ou remplacées préservent le dernier Bag réussi.

Choisissez jusqu'à 100 000 lignes de facture. Query mesure l'exécution et l'extraction complète ; l'encodage serveur mesure l'encodage de ligne TYTX/JSON. La réception du corps chevauche le décodage et l'insertion du client et n'est pas un temps réseau isolé. Ready se termine avant la publication et le rendu des Data. La recherche reste locale et exclut le débounce et la peinture.

Les anciennes leçons de réponse JSON HTTP et WebSocket complète sont supprimées. Leur comparaison sur 100 000 lignes reste une preuve historique dans GC-375. cachedFetch reste une page Asqueel uniquement séparée avec recherche/tri serveur et une petite fenêtre de navigateur. Cette route JSONL est disponible sur les hôtes de base Kajenn locaux et les aperçus de version.
