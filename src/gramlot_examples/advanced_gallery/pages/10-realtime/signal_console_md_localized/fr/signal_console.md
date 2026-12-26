# Commande de télécommande

Modifier **Une fréquence** ici et regardez la fréquence et le tracé dans le laboratoire ci-dessous. Sélectionnez **Multiplier** et comparez le pic signalé avec le signal mixte. La console démarre à 5 Hz, phase zéro pour B et soustraction, donc la première connexion est visible.

## Comment ça marche

La console et le laboratoire intégré sont deux pages Gramlot. Chacun dispose de ses propres données. L'iframe copie quatre chemins explicites de la console lorsqu'elle se connecte et chaque fois qu'ils changent.

- `lab.a.params.frequency` définit la première fréquence.
- `lab.b.params.phase` définit la deuxième phase.
- `lab.mix.operation` sélectionne le calcul.
- `lab.running` démarre ou met en pause l'animation.

Ces entrées se propagent dans une direction. Une modification locale à l'intérieur du laboratoire reste locale jusqu'à ce que la console envoie un autre changement à ce chemin. Le canal de retour est un `dataSubscriber` qui copie `lab.result.peak` de l'iframe dans `lab.readback` sur cette page. La console reçoit le pic sans recevoir aucun tableau d'échantillons.
