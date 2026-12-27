# Ondes sinusoïdales en continu

> **Ce que vous apprendrez** — Mettez en pause ou modifiez la fréquence d'un signal roulant de 600 échantillons.

Ceci est l'exemple original d'onde sinusoïdale roulante de 600 échantillons. Choisissez 2, 10, 30 ou 60 mises à jour par seconde. Mettez en pause pour inspecter ou zoomer ; reprenez pour suivre les nouvelles données. Réinitialiser reconstruit la sélection d'échantillons initiale.

Le client ordinaire `dataController` le minuteur appelle le composant associé `Logic.tick`. Il supprime la ligne la plus ancienne et ajoute un nouvel échantillon dans le même Bag. Deux courbes décalées en phase partagent les mêmes positions X. La modification de la fréquence demandée préserve les 600 derniers échantillons. Le compteur de fréquence observée mesure les mises à jour du minuteur, non les images rendues.

Le module de page `01-streaming.js` contient également la génération du signal `Logic`; le rendu du graphique est le composant partagé existant. Comparez les moteurs compatibles dans les paramètres du graphique. Aucun échantillonneur serveur, WebSocket ou tampon de streaming spécial n'est introduit.
