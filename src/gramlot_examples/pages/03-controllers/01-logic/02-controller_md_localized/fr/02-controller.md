# Contrôleurs de données

**Essayez ceci:** Modifiez le nom, envoyez une requête et testez l'entrée retardée. Chaque section montre une raison différente pour qu'un contrôleur s'exécute ; les compteurs rendent ces déclenchements visibles.

Un contrôleur réagit aux changements de données et écrit d'autres valeurs. Vous apprenez quand utiliser un contrôleur pour une action plutôt qu'une formule pour un résultat. Son filtre de chemin distingue où un changement s'est produit, non qui l'a fait.

**Utilisations:** Liaisons de données et contrôleurs locaux.

<details>
<summary>Plus de détails</summary>

**Objectif:** Choisissez un contrôleur pour un effet et identifiez son déclenchement.

**Avant cette leçon:** [c01 · Formule](01-formula.md).

## Lisez la page

Un `dataController` exécute du code pour les effets. En code en ligne, `this` est son nœud Source ; `this.SET` écrit les données relatives. Le premier contrôleur écrit `.invalid`, dont le pointeur contrôle l'avertissement.

```python
check.dataController("this.SET('.invalid', !name.trim())", name="^.name", _init=True)
```

Le bouton de requête déclenche un chemin de données, non une requête HTTP. Le contrôleur de recherche attend 400 ms après la dernière modification. L'horloge s'exécute à `_onStart` et se répète tous les `_timing` secondes ; 0 désactive la répétition.

Python construit Source sur le serveur ; son équivalent JavaScript le construit sur Node/Bun ou dans un Worker autonome. Les liaisons, les actions et toute logique s'exécutent dans le navigateur ; les chaînes Python contenant du JavaScript ne sont pas exécutées par Python.

## Essayez et prédisez le résultat

1. Effacer Nom : l'avertissement apparaît ; tapez Ada : il disparaît.
2. Appuyez sur Envoyer une requête deux fois : le compteur local devient 2, sans appel serveur.
3. Tapez une recherche rapidement et pausez : « Recherche de … » apparaît après le délai de rebond. Définissez Intervalle à 0 : les prochains tics périodiques s'arrêtent.

## Modifiez-le et vérifiez

Modifiez `_delay=400` en `_delay=800`, rechargez et tapez une autre requête.

**Réponse:** le dernier texte apparaît après environ 800 ms de silence, une fois ; aucun véritable service de recherche n'est contacté. Le minutage est un ordonnancement de navigateur approximatif, non une horloge de précision.

## Le même exemple à travers les étapes

e13 utilise le même `_timing` sur un contrôleur pour déplacer un cercle SVG à travers les attributs Source. Pour un effet de contrôleur répété, le fournisseur possède le nettoyage du minuteur, de sorte que les auteurs de page n'ont aucun handle de minuteur et aucun `clearInterval`. Ici, le contrôleur écrit les données ; le contrôleur d'e13 écrit les attributs Source.

## Avancé : filtrer le chemin modifié (0.2.0)

La section facultative utilise la logique nommée de `02-controller.js`. Deux contrôleurs observent `.filter.name`, et deux observent le Bag `.filter.address`; chaque paire diffère uniquement en `_userChanges`. Commencez par un rechargement : tous les compteurs sont à zéro.

1. Modifiez le nom suivi, puis quittez le champ : name_exact/name_all deviennent 1/1.
2. Appuyez sur SET le nom : les deux deviennent 2/2. Les écritures programmatiques sur le chemin exact se qualifient aussi.
3. Remplacer le Bag contenant : name_all devient 3 et address_all devient 1, tandis que les compteurs exacts restent 2 et 0.
4. Changer l'enfant adresse : address_all devient 2 ; address_exact reste 0 car `.filter.address.city` se trouve sous le chemin observé `.filter.address`.

Exercice : changer `_userChanges=True` à False sur un observateur exact, recharger et répéter. **Réponse:** cet observateur accepte maintenant les événements conteneur/enfant comme son observateur non filtré jumelé. L'indicateur n'est pas un détecteur humain-versus-code. Le Bag Data utilisé pour le remplacement reste un Data ordinaire, non un magasin d'état parallèle.

## Limites et prochaine étape

`requests` sur cette page compte les événements locaux déclenchés. Les `_userChanges` compteurs avancés sont séparés de `requests`: ils filtrent les modifications de chemin exact, y compris les écritures programmatiques, non l'identité humain versus code.

Continuer avec [c03 · Logique nommée](03-named_logic.md). Voir aussi [le guide de liaison de données](https://gramlot.readthedocs.io/en/latest/docs/public/097-data-binding.html#gc-095-055) explique le contrat complet.

**Données d'exemple:** `02-controller_data.tytx` fournit le Bag initial en Python et JavaScript. Les valeurs par défaut de l'interface initialisent l'état de l'interface utilisateur ; les liaisons gèrent les modifications ultérieures.

</details>
