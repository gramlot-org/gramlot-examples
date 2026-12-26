# Calculer une estimation de chambre

**Essayez ceci:** Changez la chambre, les clients et les nuits. Suivez le tarif, le sous-total, la remise, le total et l'acompte ; Préparer le résumé capture une image au moment du clic.

Choisissez Classique ou Supérieur, 1–4 clients et 1–30 nuits. Deux clients sont inclus ; chaque client supplémentaire coûte 25 € par nuit. Les tarifs illustratifs sont 90 € et 140 €.

Sept déclarations dataFormula explicites forment la chaîne :

1. Le choix de chambre détermine le tarif de base de la chambre.
2. Les clients déterminent le supplément pour client supplémentaire.
3. Tarif + supplément donne le prix par nuit.
4. Prix par nuit × nuits donne le sous-total du séjour.
5. Sept nuits ou plus génèrent une remise de 10 % du sous-total.
6. Sous-total − remise donne le total.
7. 30 % du total, arrondi à l'euro entier, donne l'acompte.

Pour Supérieur, trois clients et sept nuits, le prix par nuit est 165 €, sous-total 1 155 €, remise 115,50 €, total 1 039,50 € et acompte 312 €. Six nuits suppriment la remise : total 990 € et acompte 297 €.

Les règles de validation, de minimum et de maximum maintiennent les brouillons rejetés en dehors des données acceptées. Essayez cinq clients ou 31 nuits : le brouillon reste visible et le calcul conserve les valeurs acceptées précédentes. Corrigez le champ pour reprendre les mises à jour.

Préparer le résumé lit le total actuel avec `=.total` et enregistre une image. Les entrées de formule utilisent `^` et réagissent aux changements ; le résumé change uniquement au clic. Cet exemple ne réserve pas de chambres ni ne traite de paiements.

La Page Python conserve les champs, la chaîne de calcul et l'action de capture d'image ensemble. La configuration CSS appairée et compatible avec les collections sont séparées. Les courtes expressions de navigateur sont visibles dans les déclarations Python.

Essayez trois modifications indépendantes, en commençant par Classique / deux clients / trois nuits :

- Clients `validate_max=4` → `6`: cinq clients produisent un total de 495 € et un acompte de 149 €.
- Remise `nights >= 7` → `nights >= 5`: cinq nuits produisent un total de 405 € et un acompte de 122 €.
- Supplément `* 25` → `* 15`: trois clients produisent un total de 315 € et un acompte de 95 €.

Les copies téléchargeables modifient une règle chacune ; le texte explicatif est également mis à jour où il répète cette règle. Rétablissez la ligne de base avant chaque modification indépendante.

La qualification du navigateur Python dans Chromium et WebKit couvre la sélection, les sept résultats, la limite des sept/six nuits, les brouillons invalides/vides, la correction, les instantanés de clic, les trois copies modifiées et le débordement mobile. JavaScript est testé séparément en smoke-test ; ce n'est pas un substitut aux vérifications du navigateur Python.

## Inspecter, modifier Python, recharger

Ouvrez l'inspecteur de galerie, sélectionnez Data → estimate, et suivez le sous-total, la remise, le total et l'acompte en changeant le nombre de nuits. Pour Classic / deux clients / cinq nuits, la règle d'origine donne 450 / 0 / 450 / 135. Changez `nights >= 7` en `nights >= 5` en Python, enregistrez, laissez le serveur de développement se recharger, puis rechargez la page et entrez à nouveau cinq nuits. Les nouveaux résultats sont 450 / 45 / 405 / 122. L'inspecteur suit Data ; il n'exécute pas une formule modifiée dans Source en direct. Le contrat d'activation existant est inchangé.

**Données d'exemple:** `02-room_estimate_data.tytx` fournit le Bag initial en Python et JavaScript. Les valeurs par défaut de l'interface initialisent l'état de l'interface utilisateur ; les liaisons traitent les modifications ultérieures.
