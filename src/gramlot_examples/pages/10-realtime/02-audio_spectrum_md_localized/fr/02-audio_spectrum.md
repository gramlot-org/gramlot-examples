# Analyse du microphone

> **Ce que vous apprenez**
>
> Connectez une source de données de navigateur en direct à des graphiques partagés : l'analyseur audio écrit
> la forme d'onde et le spectre sous forme de tableaux numériques dans Data, et les graphiques observent ces valeurs.

## Essayez

Appuyez sur **Lecture** et accordez l'accès au microphone. Parlez ou faites un bruit : la forme d'onde affiche l'amplitude dans le temps, tandis que le spectre affiche l'énergie par fréquence. Appuyez sur **Arrêt** pour libérer le microphone. HTTPS ou localhost est requis.

## Suivre le code

`main()` déclare les contrôles et les panneaux de graphiques. `audioAnalyser` possède la capture du microphone et publie ses sorties via des liaisons de données. Les graphiques lisent les mêmes chemins Data ; l'exemple ne dessine pas les échantillons avec du code DOM d'application.

La taille FFT contrôle la fenêtre d'analyse et la résolution en fréquence. Le taux de rafraîchissement contrôle la fréquence à laquelle les échantillons atteignent les graphiques. L'échelle en dB est relative au signal numérique, non calibrée en pression acoustique. Le traitement du microphone du navigateur peut affecter les mesures.

## Confidentialité et cycle de vie

La capture commence seulement après Lecture. L'audio reste dans le navigateur : cet exemple ne l'enregistre ni ne le charge. Arrêt libère la capture. L'autorisation du microphone et les appareils disponibles dépendent du navigateur et du système d'exploitation.

## Lire à côté de l'exemple en direct

Faites glisser l'étiquette de l'onglet Exemple, Explication ou Code hors de la bande pour organiser les panneaux flottants côte à côte. Fermez une fenêtre flottante pour ramener son panneau à l'onglet.

## Un nœud par instantané

Chaque sortie est un nœud Data contenant un tableau. Avec une taille FFT de 1024, la forme d'onde contient 1024 nombres et le spectre en contient 512 ; ce ne sont pas 1536 nœuds Bag. Chaque image remplace les tableaux, activant les liaisons existantes. Les graphiques conservent leurs instances de composant et de moteur de rendu. Un tableau vide signifie qu'aucun échantillon n'est disponible pour l'instant.

`signal_chart()` réutilise la même déclaration pour les deux graphiques. `rowMode="samples"`
sélectionne l'entrée de tableau partagée. X est l'index d'échantillon multiplié par `sampleStep`: 1000 / taux d'échantillonnage donne les millisecondes ; taux d'échantillonnage / taille FFT donne les hertz. Les formules s'exécutent avant le rendu (`_init=True`), ce qui fournit un pas de 1 jusqu'à ce que capture fournisse une fréquence d'échantillonnage. Le fichier Data partagé définit l'état arrêté initial, le plancher du spectre et les options de série pour les trois serveurs. Jusqu'à ce que l'analyseur publie son premier cadre, les graphiques affichent « Aucune donnée à afficher ». Les valeurs de spectre en dessous du plancher configuré, y compris le silence, deviennent −100 dB. Les options de série restent un petit Bag de configuration, séparé des échantillons. L'exemple utilise `chartView` directement : le configurateur ChartPane basé sur les lignes n'est pas applicable à ces instantanés de signal.

## Axes stables

L'amplitude de la forme d'onde reste entre −1 et +1 ; le spectre reste entre minimumDb et 0 dB. Les instantanés calmes et forts restent donc visuellement comparables.
`sampleMin` et `sampleMax` définissent ces plages dans le composant de graphique partagé. L'étendue horizontale change uniquement avec la taille FFT ou la fréquence d'échantillonnage, jamais avec l'amplitude du signal.


## Le contexte rend le bloc réutilisable

Le conteneur principal a `datapath="audio"`. Ses contrôles et analyseur utilisent les liaisons relatives, telles que `^.running` et `^.waveform.samples`. Chaque graphique reçoit un conteneur avec son propre chemin de données relatif : `.waveform` ou `.spectrum`. À l'intérieur de
`signal_chart`, les noms ne changent jamais : `.samples`, `^.step` et `^.options`. Déplacer le conteneur déplace son contexte Data ; l'aide ne construit pas les chemins ni ne connaît le nom de son instance. Les tableaux d'échantillons vivent donc dans
`audio.waveform.samples` et `audio.spectrum.samples`.

Les deux sélecteurs numériques utilisent le même modèle : `.fftSize` et `.frameRate` sont des contextes d'instance ; `number_choice` lit `.choice` et calcule `.value`.
