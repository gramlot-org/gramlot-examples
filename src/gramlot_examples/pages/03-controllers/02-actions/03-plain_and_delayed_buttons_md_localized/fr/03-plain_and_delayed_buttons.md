# Actions différées

**Essayez ceci:** Cliquez plusieurs fois rapidement sur un bouton différé, puis attendez. Comparez son exécution unique regroupée avec l'action immédiate et la réinitialisation du formulaire natif.

Réinitialisez un formulaire HTML ordinaire, puis comparez la même action Gramlot avec et sans délai. Plusieurs clics rapides deviennent une exécution, avec la taille du groupe affichée ci-dessous.

**Utilisations:** Source, Data et actions/contrôleurs de bouton ; ajouts de core 0.2.19 : `html_button` et bouton `_delay`. Pas de Web Components ni d'appels d'endpoint. Les leçons précédentes conservent leur portée de version initiale.

**Essayez:** modifiez la valeur Native et appuyez sur Native reset. Cliquez deux fois sur Immediate action : Executions augmente deux fois. Cliquez trois fois rapidement sur Delayed action : après 600 ms depuis le dernier clic, Executions augmente une fois et Clicks affiche 3. Un nouveau groupe recommence à partir de 1. Delayed controller fait la même chose avec une méthode nommée. Delayed confirmation ouvre une question après le groupe ; Cancel n'exécute pas l'action.

<details>
<summary>Plus de détails</summary>

`html_button` affiche un `<button>` sans type implicite ni mécanisme de clic Gramlot. Ici `type="reset"` permet au navigateur de réinitialiser un champ non lié. Utilisez `type="button"` pour un bouton simple qui ne doit pas soumettre un formulaire ; les événements explicites utilisent `connect_onclick`. `action`, `ask`, `fire` et `_delay` appartiennent à `button`, pas `html_button`.

Les boutons immédiat et différé s'affichent comme `<button>`. L'exemple différé ajoute seulement `_delay=600`; l'action reste la même. Chaque clic redémarre le minuteur. Le dernier événement fournit les modificateurs, et l'action différée lit ses arguments quand elle s'exécute. `_counter` est le nombre de groupes ; un contrôleur imbriqué le reçoit comme `button_counter`. Sans délai, le compteur existant compte la durée de vie entière du bouton.

Un conteneur peut fournir un `_delay`hérité ; un zéro explicite sur un bouton le rend immédiat. Le délai du bouton précède l'action, ask, fire et le fournisseur imbriqué. Le propre `_delay` d'un contrôleur retarde séparément ses déclencheurs Data/subscription. Les écouteurs d'événements natifs explicites s'exécutent toujours à chaque clic. La suppression du bouton ou la fermeture de sa page annule les travaux en attente. L'ancienne protection héritée de 200 ms pour les clics immédiats n'est pas introduite.

**Exercice:** modifiez seulement `_delay` de 600 à 1200. **Résultat:** le dernier clic reporte la même action pendant 1,2 seconde ; l'action et sa logique de comptage ne changent pas.

**Données d'exemple:** `03-plain_and_delayed_buttons_data.tytx` fournit le Bag initial en Python et JavaScript. Les valeurs par défaut d'interface initialisent l'état de l'interface utilisateur ; les liaisons gèrent les modifications ultérieures.

</details>
