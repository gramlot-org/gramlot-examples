# Rechercher dans une liste et sélectionner une valeur

**Essayer:** Rechercher une légende de livraison et la sélectionner. Le deuxième champ suit ; le relevé contient son code plutôt que la légende affichée.

Rechercher une légende, stocker son code. Deux champs partagent le même choix et la même liste.

**Utilise:** la collection d'entrée 0.3, labelbox partagée, liaisons Source et Data. Aucun point de terminaison ni moteur de validation.

<details>
<summary>Plus de détails</summary>

Tapez `Exp`, puis appuyez sur Entrée ou cliquez **Express**. Magasins de données `express`, tandis que les deux champs affichent **Express**. Le bouton fléché ouvre tous les choix ; utilisez Haut/Bas pour naviguer et Entrée pour sélectionner. Échap restaure la légende validée. Vider le champ et le quitter écrit null. Une légende inconnue reste comme brouillon invalide et ne remplace pas Data.

`values="^choices"` lit `code:Caption` paires séparées par des virgules depuis Data. La mise à jour de cette valeur actualise les choix. `filteringSelect` est un composant ; simple `select` reste l'élément HTML natif.

```python
fields.filteringSelect(value="^choice", values="^choices", lbl="Delivery")
```

Activer le mode lecture seule sans remplacer l'entrée ; les variantes de mise en page des étiquettes se trouvent dans Paramètres (⚙) dans le pied de page de la galerie. Les deux champs utilisent le même `lbl_` et `box_` contrat que les contrôles précédents, avec des cartes compactes et des largeurs de champ délimitées.

**Exemple de données:** `03-filtering_select_data.tytx` fournit le Bag initial en Python et JavaScript. Les valeurs par défaut de l'interface initialisent l'état de l'interface utilisateur ; les liaisons gèrent les modifications ultérieures.

</details>
