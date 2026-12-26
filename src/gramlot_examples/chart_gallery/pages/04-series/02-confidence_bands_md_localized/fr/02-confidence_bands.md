# Bandes de confiance

Affiche l'intervalle autour d'une série d'estimations en utilisant deux limites fournies.

## Essayer

À l'étape 2, l'intervalle s'étend de 14 à 16. À l'étape 7, il s'étend de 18 à 32. Choisir **Contour uniquement** pour voir comment les lignes supérieure et inférieure définissent la région ombragée. L'estimation reste en place.

## Fonctionnement

L'échantillon comprend une estimation précalculée et deux limites de confiance illustratives pour chaque étape. Le graphique n'effectue aucun calcul statistique. Le `range` Bag under `.options.bands` nomme les séries supérieure et inférieure sur le même axe. Le sélecteur change la couleur de remplissage entre elles.
