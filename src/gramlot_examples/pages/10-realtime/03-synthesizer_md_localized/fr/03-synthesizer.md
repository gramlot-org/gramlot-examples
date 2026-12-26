# Synthétiseur

> **Ce que vous apprenez**
>
> Construisez un instrument à partir de Data : le clavier écrit les notes tenues, les boutons écrivent les
> paramètres du son, et un module Logic transforme ces valeurs en Web Audio. Des tiroirs, un arbre et
> deux graphiques complètent l'espace de travail.

## Essayez

Cliquez sur une touche. La position verticale définit l'intensité : le haut de la touche est doux et le bas est fort. Maintenez le bouton enfoncé et déplacez-vous vers le haut et vers le bas pour modifier l'intensité de la note jouée. Glissez sur les touches pour jouer un glissando.

Cliquez sur le synthétiseur une fois pour lui donner le focus clavier. Puis jouez avec les touches de l'ordinateur :
`A S D F G H J K L ;` sont les touches blanches à partir de C4, et `W E T Y U O P` sont les touches noires. Plusieurs touches sonnent ensemble. Maintenez Maj pour garder les notes : relâcher Maj les libère. Z et X transposent le clavier entier d'une octave vers le bas ou vers le haut.

Dans l'exemple Python ou JavaScript, maintenez **A** tout en glissant le **Joystick**.
Déplacez-vous à gauche ou à droite pour le trémolo (volume pulsé), vers le haut ou vers le bas pour un vibrato supplémentaire (hauteur pulsée), ou en diagonale pour les deux. **Taux Hz** contrôle les deux effets. Relâchez le joystick tout en maintenant la note pour entendre le son original revenir.

Choisissez un son dans le tiroir **Sounds** à gauche. Ouvrez **Sound** à droite pour combiner trois oscillateurs, puis enregistrez le résultat : il apparaît sous My sounds. Ouvrez **Scope** en bas pour voir la forme d'onde, les harmoniques et la figure de Lissajous de la sortie.

## Data pilote le son

Le conteneur principal contient `datapath="keyboard"`. Tous les chemins ci-dessous lui sont relatifs.

- `.held` contient un nœud pour chaque note tenue, par exemple `n60` pour la touche d'écran C4. Sa valeur
  est l'intensité, de 1 à 127. La souris, les touches de l'ordinateur et Maj écrivent cette branche.
- `.synth` contient le son : enveloppe, filtre, vibrato, volume, balance et les trois couches sous
  `.synth.layers`. Les boutons et les champs oscillateur se lient à ces valeurs.
- `.stick` contient la position du joystick en direct en dehors du son enregistré. Le
  `slider2d(point="^.stick", variant="joystick")` écrit les deux coordonnées dans un seul Bag.
  La courbe quadratique offre un contrôle fin près du centre. La moitié du débattement produit
  25% de trémolo sur X ou 25 cents supplémentaires sur Y. Les deux directions utilisent la même profondeur.
  Au relâchement, `returnSpeed=200` et `returnEasing="ease-out"` ramènent les deux axes à zéro.
- `.transpose` est le bouton Octave, de −2 à +2.

Les touches s'illuminent via leur `class` attribut : `^.held.n60:={} ? 'key white on' : 'key white'`. Aucun handler ne modifie les classes DOM.

## Une Logic pour trois pages

Les pages Python et JavaScript incluent le joystick. La page Rust utilise les boutons seuls. Tous les trois utilisent la logique du navigateur dans `03-synthesizer_aux.js`.

Les gestionnaires de clé et de souris font une ligne et appellent une méthode Logic, par exemple
`connect_onpointerdown="gramlot.logic.keyboardPress(this, event)"`. `this` est le nœud Source, donc la méthode écrit Data avec des chemins relatifs. `keyboardPress`, `keyboardGlide` et `keyboardRelease` gèrent la souris ; `computerKey` gère les touches de l'ordinateur, Maj et l'octave.

Les contrôleurs nomment les autres méthodes avec `func`:

- `syncVoices` s'exécute quand `.held` change. Il démarre une voix pour chaque nouvelle note et libère les
  voix dont la note a quitté la branche. Une intensité modifiée sur une note sonnante déplace son gain dans
  environ 15 ms.
- `updateSynth` s'exécute quand un bouton de son ou le joystick bouge. Il change l'audio partagé
  nœuds, aussi pendant que les notes sonnent.
- `listPresets`, `selectSound` et `savePreset` gèrent la bibliothèque de sons.

`=` lit une valeur sans en faire un déclencheur. `syncVoices` donc s'exécute uniquement pour les changements de note, et lit le son actuel au démarrage d'une voix.

## Le graphique audio

Chaque voix mélange ses couches actives dans une enveloppe. Toutes les voix passent ensuite par un filtre passe-bas, le volume, un équilibre stéréo, un compresseur et un analyseur. Un oscillateur basse fréquence pilote à la fois le désaccord de chaque voix et le gain du volume. À tremolo maximum, le gain oscille du silence au volume sélectionné. À vibrato maximum, le joystick ajoute 100 cents au réglage du bouton. Le compresseur maintient un accord sans distorsion.

Les navigateurs démarrent l'audio uniquement à l'intérieur d'un geste utilisateur. Les méthodes de gestionnaire appellent `unlockAudio()` d'abord : il crée le contexte audio et le reprend quand il est suspendu.

## Bibliothèque de sons

Le **Sounds** tiroir est un `tree` sur `.library`. `buildLibrary` écrit une branche pour chaque catégorie de fabrique et une branche Mes sons pour les sons enregistrés dans ce navigateur. Le chemin sélectionné arrive dans
`.librarySelection`. `selectSound` écrit chaque valeur de ce son sous `.synth`et les widgets suivent leurs liaisons. Les sons enregistrés restent dans le stockage du navigateur de ce site.

## Portées

Le tiroir Scope suit la dernière note jouée. `watchScope` lit l'analyseur au maximum tous les 50 ms tandis qu'une note sonne et écrit deux tableaux.

- **Forme d'onde** affiche les trois dernières périodes de la note. La fenêtre commence où le signal
  croise zéro vers le haut, donc la forme reste immobile. Un oscillateur sinus montre un sinus ; Saw montre une
  dent de scie ; deux oscillateurs désaccordés montrent le battement.
- **Harmoniques** affiche les harmoniques 1 à 16 de la note, relatives à la plus forte. Un sinus n'en a qu'une
  barre. Une dent de scie possède chaque harmonique, avec un niveau 1/n. Une onde carrée possède uniquement les harmoniques impairs.
  Tournez Cutoff vers le bas pour voir le filtre supprimer les barres supérieures.
- **Lissajous** dessine la sortie en X par rapport à la même sortie un quart de période plus tard en Y. Une sinusoïde
  dessine un cercle ; toute autre forme d'onde dessine sa propre figure. Deux oscillateurs désaccordés font tourner la
  figure lentement, et le vibrato la fait respirer. Le SVG `polyline` lie `points` à
  `.scope.lissajous.points`: la Logic écrit les points et aucun gestionnaire ne dessine sur le DOM.

Les trois oscilloscopes utilisent le pic le plus élevé de la note actuelle comme échelle. Ils rétrécissent avec la libération et reviennent à 0 en silence.

La forme d'onde utilise le graphique en ligne uPlot de l'exemple du microphone. uPlot trace uniquement des lignes, donc les harmoniques utilisent le graphique en barres ECharts. Le fichier Data partagé définit les options de série et l'étape de forme d'onde initiale pour les trois serveurs.
