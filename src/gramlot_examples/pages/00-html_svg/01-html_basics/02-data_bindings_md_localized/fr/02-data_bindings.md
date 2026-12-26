# Données et liaisons

## Essayez

Tapez dans le champ de texte : le paragraphe change immédiatement. Survolez le paragraphe pour voir le même texte en tant qu'infobulle. Déplacez le curseur : le paragraphe s'efface sans modifier son texte. Le message utilise un texte de 48 px pour que le changement d'opacité soit facile à voir.

## Pourquoi ces lignes

`default` initialise l'entrée liée dans la **Magasin de données**, un Bag, quand elle n'a pas encore de valeur ; une valeur existante est conservée :
`message` contient du texte et `opacity` contient un nombre. Data est l'état actuel de la page ; il est séparé des déclarations qui décrivent son interface.

`^message` connecte une déclaration à l' `message` entrée. Sur l'entrée HTML,
`value` lit cette entrée et les modifications de l'utilisateur s'y écrivent. `live=True` en Python (`live: true` en JavaScript) écrit lors de la saisie ou du glissement, plutôt que d'attendre l'événement de changement du contrôle.

La deuxième entrée est aussi du HTML ordinaire : `type="range"` en fait un curseur.
`min`, `max` et `step` sont des attributs fixes définissant sa plage. Son `value`
est connecté à `opacity`, donc déplacer le curseur met à jour cette entrée Data.
`lbl` fournit chaque label visible et l'associe automatiquement à son entrée. Il n'est pas nécessaire de répéter le label dans un attribut ARIA.

`root.p("^message", ...)` connecte le **contenu** du paragraphe à Data. Son `title="^message"` connecte un **attribut HTML** à la même entrée. Son `opacity="^opacity"` connecte un **attribut de style** à l'entrée du curseur. Un mécanisme de liaison unique fonctionne pour les valeurs, le contenu et les attributs ; aucun gestionnaire d'événement ni redessinage manuel n'est nécessaire. Le curseur s'arrête à 0,2 pour que le texte reste visible.

## Regarder à l'intérieur avec Inspector

Avec cet exemple ouvert, choisissez **Inspector** dans la barre de galerie. Dans **Data**, trouvez `message` et `opacity`, puis tapez et glissez à nouveau : leurs valeurs changent avec les contrôles. Dans **Source**, trouvez les deux `input` nœuds et le `p`
nœud. Inspectez la valeur et les attributs du paragraphe : ils contiennent les `^`
liaisons déclarées dans le code.

Source décrit ce que la page contient et comment elle est connectée. Data contient ce que ces connexions lisent actuellement. Cette distinction s'applique également aux composants Gramlot introduits après Fundamentals.
