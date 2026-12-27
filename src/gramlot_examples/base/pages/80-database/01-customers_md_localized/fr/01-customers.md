# Clients dans les adaptateurs de base de données

Recherchez un client, sélectionnez-le et vérifiez la localité et le nom d'État complet. Rouvrez et effacez la sélection. Dans dbComboBox, Entrée conserve le texte libre ; les flèches ou les clics sélectionnent une suggestion.

L'hôte Asqueel transmet `auxColumns='@state.name'` directement, sans aliasColumn de modèle. Asqueel retourne `_state_name`; `selected__state_name` l'écrit dans les données de la page. Les colonnes auxiliaires affichent le client et l'État avec les étiquettes du modèle. La même page Python reçoit la `state_name` projection enregistrée de SQLAlchemy/Django depuis leurs exécuteurs ; ces fournisseurs conservent leur jointure externe native et annotation F.

La source contient 3 200 clients. La copie conserve chaque ligne et ses 21 colonnes physiques. Aucune stratégie de suppression logique ni colonne physique de nom d'État n'est ajoutée. Le fournisseur en lecture seule retourne au maximum dix suggestions.
