# Créateur de couleurs réutilisable

**Essayez ceci:** Ouvrez la palette, sélectionnez Arrière-plan, Texte ou Ombre et déplacez un curseur. Les modifications aléatoires affectent uniquement le bloc sélectionné ; les trois éditeurs utilisent la même méthode sous différents chemins de données.

Ceci est un exemple d'apprentissage de blocs Source réutilisables.

Ouvrez la palette flottante avec l'icône de palette à côté du titre. Sélectionnez un bloc en cliquant à l'intérieur ou en mettant l'accent sur l'un de ses curseurs ; son arrière-plan est mis en surbrillance. La fenêtre flottante est non-modale et déplaçable. Fermez-la et rouvrez-la pour conserver les couleurs.

Déplacez **Rouge**, **Vert** ou **Bleu** dans un panneau. Son échantillon, sa valeur RVB numérique et une partie de l'affiche se mettent à jour immédiatement. Les deux autres panneaux conservent leurs valeurs. La palette a **un bouton Aléatoire**. Il attribue trois entiers aléatoires de 0 à 255 au bloc sélectionné uniquement. L'arrière-plan est sélectionné initialement en utilisant une valeur par défaut Data. La sélection appartient à la palette ; l'assistant RVB réutilisable ne sait pas quel bloc est sélectionné et utilise uniquement son propre chemin de données relatif.

Essayez les curseurs également avec le clavier : mettez l'accent sur un curseur et utilisez les touches fléchées.

## Ce qu'il faut remarquer

Les neuf curseurs sont créés par deux boucles, pas neuf déclarations copiées.
`palette()` appelle `color_rgb()` sur trois sections avec différents chemins de données relatifs :
`.background`, `.ink` et `.shadow`, sous le `maker` du contexte du page. Les `^.red`, `^.green`, `^.blue` et `.rgb` de la méthode restent inchangés.

`color_rgb()` définit une formule locale ; ses trois instances se calculent indépendamment.
`preview()` est lié à leurs résultats. Une action de bouton courte utilise le contexte sélectionné pour écrire les valeurs de canal aléatoires. Il n'y a pas de mises à jour manuelles du DOM, d'appels RPC ou de Logique personnalisée du navigateur. Les couleurs initiales sont les valeurs par défaut de l'interface sur les curseurs. Le rechargement les restaure ; cet exemple n'enregistre pas de palette.

## Lisez le code dans cet ordre

1. **main**: ouvrez la palette et composez l'exemple.
2. **palette**: créez trois contextes, suivez la sélection et randomisez celui qui est sélectionné.
3. **color_rgb / colorRgb**: parcourez les canaux et calculez la valeur RVB locale.
4. **preview**: consommez les trois résultats dans les styles d'arrière-plan, de texte et d'ombre.

La feuille de style d'accompagnement gère la mise en page, la typographie et la présentation adaptative ; elle ne contient aucun comportement applicatif. Les contrôles se trouvent dans une palette flottante séparée, laissant l'aperçu principal visible. Les thèmes de galerie clair et sombre stylisent les contrôles environnants ; les couleurs d'affiche choisies vous appartiennent et peuvent intentionnellement produire un mauvais contraste.

## Le réutiliser dans un projet

Voir le [guide de composition](README.md) pour `from mywidgets import color_rgb`. Extrayez la méthode dans une fonction acceptant un nœud Source parent, sans `self`. Un parent différent `datapath` réinstalle toutes ses liaisons locales. Passer le même contexte à deux instances les rend plutôt capables de modifier les mêmes données.

La même règle s'applique aux blocs plus grands : un formulaire d'adresse client, un panneau de filtre ou une carte de synthèse peut être une fonction avant d'avoir besoin de devenir un nouveau composant.
