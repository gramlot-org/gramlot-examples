# État et client

Changer l'État après avoir choisi un Client. Une condition dure conserve l'ancienne sélection avec une erreur ; une condition faible est une préférence. Les paramètres sont des liaisons Data réactives. Basculer l'étiquette État entre Nom complet et Code : caption_field actualise l'étiquette tout en conservant la clé sélectionnée.

**Texte libre ou client** est un `dbComboBox`: sa valeur est le texte lui-même. Entrée conserve le texte libre ; les flèches ou un clic choisissent une suggestion dans la même table de clients, et `selected_suburb` copie la localité de ce client dans Data.

L'hôte fournit un service de sélecteur Asqueel en lecture seule pour la base de données PostgreSQL Invoice. Les deux `dbSelect` contrôles et le `dbComboBox` appellent le même `dbSelect` point de terminaison. Leurs valeurs sélectionnées et leurs légendes appartiennent à la branche `selection` Data de cette page.
