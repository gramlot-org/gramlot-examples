# Combiner du texte libre et des suggestions

**Essayer ceci:** Choisissez une ville suggérée, puis entrez une ville en dehors de la liste. Les deux sont acceptées : les suggestions assistent le texte libre plutôt que de le restreindre.

Choisissez une ville suggérée ou entrez une autre. Deux champs partagent le même texte ; les suggestions ne restreignent pas ce que vous pouvez écrire.

**Utilise:** la collection d'entrée 0.3, labelbox, les liaisons Source et Data. Aucun point de terminaison ni moteur de validation.

<details>
<summary>Plus de détails</summary>

Tapez `Pa` et choisissez **Paris** dans les suggestions. Tapez ensuite une ville absente de la liste et appuyez sur Entrée ou quittez le champ : le nouveau texte est accepté et apparaît dans les deux contrôles.

```python
fields.comboBox(value="^choice", values="Rome,Paris,Berlin", lbl="City")
```

`comboBox` stocke le texte, y compris la légende d'une suggestion choisie. Comparez **Sélection filtrée**, qui accepte uniquement les choix listés et stocke leurs codes. Si `values` contient `code:Caption` des paires, comboBox stocke toujours la légende, pas le code.

La flèche ouvre toutes les suggestions. Haut/Bas déplace la surbrillance ; Entrée ou un clic la choisit. Échap annule un brouillon non validé. Un texte vide écrit une chaîne vide ; un null initial intact reste null. `live=True` active les mises à jour de texte en cours de frappe, via la même liaison et la gestion IME que textbox.

`values`, `lbl_position` et readonly peuvent suivre les pointeurs Data. Changer le libellé préserve l'entrée et le curseur. Les cartes et champs restent compacts, en utilisant le contrat `lbl_` et `box_` de style partagé.

**Données d'exemple:** `05-combo_box_data.tytx` fournit le Bag initial en Python et JavaScript. Les valeurs par défaut de l'interface initialisent l'état de l'interface utilisateur ; les liaisons gèrent les modifications ultérieures.

</details>
