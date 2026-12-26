# Champs numériques

**Essayez ceci:** Entrez une décimale, puis essayez du texte invalide et quittez le champ. Comparez le brouillon modifiable avec la valeur numérique acceptée et sa copie formatée.

Essayez une décimale avec virgule, un entier et une Décimale exacte. Le texte invalide reste dans le champ sans modifier Data.

**Utilise:** la collection d'entrée 0.3, labelbox, Data typé, locale de page et formatage Gramlot. Pas d'appels à endpoint ni moteur de validation.

<details>
<summary>Plus de détails</summary>

La locale de page est `it-IT`: entrez `38,25`, sans séparateurs de milliers. Le montant accepte 0–100 ; le champ entier rejette les fractions. `dtype="N"` conserve une Décimale, y compris les chiffres au-delà de la plage sûre de JavaScript. `format="0.00"` contrôle l'affichage, non la précision stockée. Le champ Décimale exacte commence à `9007199254740993.25`, et la valeur stockée conserve chaque chiffre : en Python la valeur initiale est un `Decimal`; JavaScript crée la même valeur avec `createDecimal`, importé de `@gramlot/gramlot/page`.

Essayez `38x`: il reste visible avec une erreur tandis que la valeur Data précédente reste intacte. Videz un champ pour écrire null. Entrer ou quitter le champ valide un brouillon valide ; Échap restaure la dernière valeur acceptée. Avec l'édition en direct, chaque entrée valide complète met à jour Data. L'entrée partielle ou invalide ne remplace jamais la valeur.

Rendez les champs en lecture seule ; essayez les variantes de disposition d'étiquette depuis Paramètres (⚙) au pied de la galerie. Tous les champs numériques respectent le contrat labelbox partagé (`lbl_` et `box_`). Les cartes restent dans les 24rem.

**Données d'exemple:** `03-number_textbox_data.tytx` fournit le Bag initial en Python et JavaScript. Les valeurs par défaut de l'interface initialisent l'état de l'interface utilisateur ; les bindings gèrent les éditions ultérieures.

</details>
