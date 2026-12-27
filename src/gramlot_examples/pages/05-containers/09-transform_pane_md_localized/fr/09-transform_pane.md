# Déplacer, faire pivoter et zoomer une carte

Une surface gestuelle et quatre champs numériques partagent la même pose dans Data. Une liaison de style distincte déplace la carte à l'intérieur de la scène.

## Essayer

1. Faites glisser la scène avec une souris, un stylet ou un doigt. **X** et **Y** suivent le glissement, et la carte se déplace avec eux.
2. Sur un écran tactile, écartez ou rapprochez deux doigts pour zoomer. Tournez-les pour faire pivoter, ou déplacez-les ensemble pour translater. Levez un doigt et continuez à glisser avec l'autre. Le compteur d'achèvement se met à jour après le dernier doigt levé, à condition que la pose finale diffère de la pose initiale.
3. Modifier **Angle** ou **Zoom** avec les champs numériques. Utilisez le séparateur décimal de votre région pour les valeurs fractionnaires, par exemple `1.5` en anglais ou `1,5` en italien. La carte se déplace via les mêmes liaisons, tandis que le compteur d'achèvement et le rapport du dernier geste conservent leurs valeurs précédentes.
4. Modifier **Note de la carte**, déplacez la carte, puis appuyez sur **Réinitialiser la pose**. La pose revient à ses valeurs d'origine et la note conserve votre texte. La réinitialisation ramène également la carte en vue si vous la déplacez au-delà de la scène rognée.

## Fonctionnement

`transformPane` suit le geste et écrit `x`, `y`, `rotate` et `zoom` via des pointeurs réactifs simples. Ici, ces pointeurs ciblent le `pose` Bag initialisé par le fichier de données TYTX compagnon. X et Y sont des décalages en pixels, la rotation est en degrés, et le zoom est un facteur d'échelle. Le volet limite le zoom à 0,5–3 par pas de 0,01.

Un `dataFormula` lit les quatre mêmes chemins et produit une déclaration de transformation CSS. La carte enfant lit cette déclaration via sa `style` liaison, donc la scène reste fixe tandis que la carte se déplace. Les champs numériques et la commande de réinitialisation écrivent sur les mêmes chemins de pose. Les champs exigent des valeurs car la surface gestuelle a besoin de nombres finis.

La méthode `onEnd` Logic nommée reçoit les quatre valeurs finales et les enregistre dans Data. Un geste stationnaire ou une annulation ne l'exécute pas. Le module Logic est partagé par les versions Python et JavaScript.
