# Temps réel

Ces pages affichent des Data qui changent plusieurs fois par seconde et les graphiques qui les suivent via des bindings ordinaires.

- **Laboratoire de signaux interactif** mélange jusqu'à quatre ondes et trace le résultat.
- **Télécommande de signal** envoie les paramètres au laboratoire dans une iframe et relit le pic.
- **Ondes sinusoïdales en continu:** un minuteur du navigateur remplace le plus ancien des 600 échantillons
  dans un Bag ; le graphique partagé se redessine à partir des Data.
- **Analyse du microphone:** le navigateur capture les échantillons du microphone à la demande
  et met à jour les graphiques de forme d'onde et de spectre. L'audio reste dans le navigateur.
- **Moniteur système** (galeries Python avec l' `system-monitor` supplément) : le
  serveur lit les données CPU, mémoire, processus, disque et réseau avec psutil et
  les livre à des panneaux de tableau de bord mobiles.
