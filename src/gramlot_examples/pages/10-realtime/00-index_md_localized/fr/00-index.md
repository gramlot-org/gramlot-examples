# Temps réel

Ces pages affichent des Data qui changent plusieurs fois par seconde et les graphiques qui les suivent via des liaisons ordinaires.

- **Ondes sinusoïdales en continu:** un minuteur du navigateur remplace l'exemple le plus ancien parmi 600 exemples
  dans un Bag ; le graphique partagé se redessine à partir des Data.
- **Analyse du microphone:** le navigateur capture les exemples du microphone à la demande
  et met à jour les graphiques de forme d'onde et de spectre. L'audio reste dans le navigateur.
- **Synthétiseur:** les touches maintenues et les boutons écrivent des Data ; un module Logic joue
  les notes avec Web Audio et affiche la sortie dans les mêmes graphiques.
  Déplacez le joystick vers la gauche ou la droite pour le trémolo et vers le haut ou le bas pour le vibrato.
- **Moniteur système** galleries Python avec `system-monitor` supplémentaire) :
  le serveur lit les données CPU, mémoire, processus, disque et réseau avec psutil et
  les envoie aux panneaux de tableau de bord mobiles.
