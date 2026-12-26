# Charger les choix avec un rappel de navigateur

**Essayez:** Recherchez l'exemple 02 et choisissez un résultat. Le rappel de navigateur lit un Bag local ; le code sélectionné s'affiche dans les deux champs sans appel serveur.

Recherchez 100 exemples aléatoires générés une seule fois dans cette page. Le rappel lit un Bag Data, sans demande serveur.

**Utilise:** la collection d'entrée 0.3, la boîte d'étiquettes partagée, les liaisons Source et Data et la Logic de navigateur nommée. Aucun point de terminaison ni moteur de validation.

<details>
<summary>Plus de détails</summary>

Rechercher `Sample 02` pour voir les exemples 020–029, puis choisissez-en un. Le deuxième champ récupère son titre dans le code sélectionné. Une nouvelle recherche ne régénère pas les valeurs aléatoires : consultez `samples` dans l'inspecteur Data pour voir les mêmes 100 enregistrements.

Python déclare le contrôle et nomme sa méthode Logic de navigateur :

```python
fields.callbackSelect(value="^choice", callback="searchChoices", lbl="Sample")
```

La méthode Logic reçoit `(node, kw)`. `_querystring` demande des correspondances ; `_id` demande l'enregistrement d'un code déjà dans Data. Elle retourne `{rows, identifier: 'id', caption: 'name'}`. Les lignes sont des objets avec des codes et des titres sous forme de chaînes. L'exemple les lit à partir d'un Bag Data initialisé par un contrôleur de démarrage ordinaire. Aucun point de terminaison, code DOM manuel ni état d'application secondaire n'est nécessaire.

Un rappel peut aussi retourner une Promise. Le contrôle affiche l'état en attente et abandonne les réponses des recherches dépassées ou des contrôles supprimés. Les défaillances de rappel s'affichent sous l'entrée. Les mêmes règles de code/titre, clavier et brouillon invalide s'appliquent comme dans la sélection par filtrage.

Activez le mode lecture seule sans remplacer l'entrée ; les variantes de mise en page d'étiquette se trouvent dans Paramètres (⚙) au pied de page de la galerie. Les deux champs utilisent le même `lbl_` et `box_` contrat que les contrôles antérieurs, avec des cartes compactes et des largeurs de champ délimitées.

</details>
