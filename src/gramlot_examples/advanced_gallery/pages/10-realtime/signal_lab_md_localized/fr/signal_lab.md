# Laboratoire de signaux interactif

Deux ondes peuvent-elles s'annuler mutuellement ? Réglez les deux sources sur Sinusoïde à 3 Hz et amplitude 0,80. Réglez A à 0° et B à 180°, avec les deux contrôles de bruit à zéro. Choisissez **Somme**. Les tracés individuels oscillent toujours mais le pic mixte s'arrondit à 0,000. Ramenez B à 0° et le pic atteint 1,600.

## Essayez

- Sélectionnez jusqu'à quatre générateurs. Le changement du nombre préserve les paramètres des générateurs inactifs. **Soustraire de A** calcule A − B − C − D pour quatre entrées. **Multiplier** et **Moyenne** fonctionnent également échantillon par échantillon.
- Comparez une onde sinusoïdale de 16 Hz avec 64 et 512 échantillons par seconde. Chaque fenêtre couvre une seconde. Le taux d'échantillonnage change le nombre de points, indépendamment de la vitesse d'animation. Les bords nets sont échantillonnés directement et peuvent se périoder.
- Déplacez le pointeur sur une trace. Tous les graphiques suivent la même coordonnée temporelle. Les échelles d'entrée sont fixes à ±1,5. La sortie se redimensionne pour s'adapter au résultat.
- **Animer** avance la fenêtre de un centième de seconde toutes les 100 ms. Mettez en pause pour comparer les traces. Le bruit est déterministe et se répète avec la fenêtre.
- Choisissez un emplacement et **Enregistrer**. Modifiez une forme d'onde ou rechargez la page et choisissez **Restaurer**. Les trois emplacements vivent dans ce navigateur pour l'origine actuelle. La restauration met l'animation en pause et reconstruit les échantillons à partir des paramètres et de la position enregistrés.

## Fonctionnement

Le même générateur est monté à `lab.a` jusqu'à `lab.d`. Chacun utilise des chemins relatifs pour ses paramètres, résumé, échantillons et styles. Une formule observe le Bag de paramètre local. L'échantillonneur, l'horloge et le groupe de curseur sont intentionnellement partagés via `lab.mix.rate`, `lab.offset`, `lab.step` et `lab.cursor`.

Le mélangeur observe les quatre tableaux d'échantillons, le nombre actif et l'opération. Son résultat pilote à la fois le graphique et le pic absolu. Essayez **Télécommande de signal** pour modifier les mêmes entrées à partir d'une deuxième page.
