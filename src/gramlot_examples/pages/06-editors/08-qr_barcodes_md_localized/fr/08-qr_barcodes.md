# Code QR et codes-barres

Modifiez le lien pour obtenir un message court et scannez le code QR. Videz le champ pour supprimer l'image.

Choisir **EAN2** dans le panneau code-barres. Son exemple est `05`. Supprimez le zéro et le widget efface l'ancien code-barres et signale la valeur invalide. Cliquez sur **Restaurer l'exemple** pour le récupérer. Le changement de format charge également un nouvel exemple.

## Fonctionnement de la page

Chaque panneau possède son propre `datapath`. Les deux champs de texte écrivent dans `^.value` au fur et à mesure de la saisie, de sorte que la modification d'un panneau n'affecte pas l'autre. Le texte conserve les zéros de début.

Gramlot fournit `qrCode` par la collection standard `drawing` . La page ajoute la collection facultative `barcodes` pour `barCode`. Les deux widgets sont rendus dans le navigateur avec lean-qr et JsBarcode.

Cliquez avec le bouton droit sur le groupe de codes-barres pour voir les mêmes formats dans un menu. La coche et le champ Format suivent `^.format`. Les deux lisent `=_gramlot.widgets.enum?widget=barCode&property=format` à partir des données système de la page. Le résolveur lit la définition du widget, de sorte que le sélecteur peut précéder le code-barres.

Le Bag de données compagnon contient le lien QR initial et un exemple pour chaque format de code-barres. Le contrôleur lit l'exemple sélectionné au démarrage, lors du changement de format et lorsque vous cliquez sur **Restaurer l'exemple**. La modification du code-barres change uniquement la valeur active.
