# Éléments enfants et styles

> **Ce que vous apprenez**
>
> Créez un conteneur avec des éléments enfants, générez une liste avec une boucle et stylisez le
> résultat via des attributs séparés.

## Un conteneur et ses éléments enfants

`section = root.section(...)` crée un conteneur. L'appel `section.h2(...)`
ajoute son en-tête ; `section.ul()` ajoute sa liste. Le `items` retourné vous permet d'ajouter des éléments enfants dans cette liste.

Dans Inspector, ouvrez Source : l'en-tête et la liste appartiennent à la section ; les trois éléments de liste appartiennent à la liste.

## Une déclaration, trois éléments

La boucle appelle `items.li(name)` une fois pour chaque nom. Ajoutez un autre nom et rechargez : vous obtenez un autre élément de liste sans autre déclaration.

La boucle construit Source lors de la création de la page. Elle n'observe pas les modifications de Data ultérieures comme les liaisons de la leçon précédente.

## Styles en tant qu'attributs

Sur la section, `padding` fournit l'espacement interne, `border_radius` arrondit les corners et `background` donne au groupe une surface visible. Sur l'en-tête,
`color` change uniquement le titre. Gramlot traduit ces attributs en CSS.

Essayez de changer la couleur de l'en-tête de `steelblue` à `seagreen`. Rechargez et vérifiez que la liste conserve sa propre couleur de texte.

## Comparez l'exemple et le code côte à côte

Faites glisser l'étiquette de l'onglet Exemple, Explication ou Code hors de la bande pour ouvrir ce panneau dans une fenêtre flottante. Déplacez la fenêtre par sa barre de titre et redimensionnez-la à partir de son coin pour organiser l'exemple à côté de ces instructions ou de son code.

Fermez la fenêtre flottante avec **×** pour revenir au même panneau à son onglet. Le détachement et l'ancrage conservent l'état de l'exemple en cours d'exécution.
