# Champs temporels

**Essayez ceci:** Modifiez les heures et les minutes, puis quittez le champ. Comparez la deuxième vue ; la valeur stockée est une heure civile, non un horodatage.

Modifiez une heure civile avec heures, minutes et secondes optionnelles. Les deux champs conservent la même valeur saisie.

**Utilisations:** la collection d'entrée 0.3, labelbox, Data typée, locale de page et formatage Gramlot. Pas d'appels de point de terminaison ni moteur de validation.

<details>
<summary>Plus de détails</summary>

Type `14:35`, `14:35:20` ou `14:35:20.125`. L'édition utilise l'horloge 24 heures ; l'affichage utilise la locale de page et `format` (`short` ou `medium`). Un affichage court peut masquer les secondes, mais ne les supprime pas de Data. Mettez le champ en focus pour voir à nouveau l'heure complète.

Python commence par `datetime.time`; TYTX `H` porte une heure civile, représentée en JavaScript le 1er janvier 1970 UTC. Aucun décalage de fuseau horaire n'est appliqué. Minuit est une valeur valide ; un champ vide écrit null. `25:00` reste un brouillon invalide sans écraser Data. Appuyer sur Entrée ou quitter le champ valide ; Échap annule. La précision aux millisecondes est prise en charge ; cet éditeur ne fournit pas de sélecteur horaire contextuel.

Rendez les champs en lecture seule ; essayez les variantes de disposition des étiquettes depuis Paramètres (⚙) dans le pied de page de la galerie. Les deux contrôles conservent le contrat labelbox partagé (`lbl_` et `box_`). Les cartes restent dans 24rem.

**Données d'exemple:** `02-time_textbox_data.tytx` fournit le Bag initial en Python et JavaScript. Les valeurs par défaut d'interface initialisent l'état de l'interface utilisateur ; les liaisons gèrent les modifications ultérieures.

</details>
