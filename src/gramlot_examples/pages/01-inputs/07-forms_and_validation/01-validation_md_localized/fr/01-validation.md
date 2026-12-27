# Valeurs obligatoires et longueur

**Essayez:** Entrez un nom d'un caractère et quittez le champ. Le brouillon invalide reste visible tandis que la valeur acceptée ci-dessous ne change pas ; corrigez-le avec deux caractères ou plus.

Essayez un nom manquant, court ou long. Vous apprenez la différence entre le brouillon visible dans un champ et la dernière valeur acceptée dans Data.

**Utilise:** la collection d'entrée 0.3, la validation partagée, les liaisons labelbox et Data. Aucun service de formulaire/sauvegarde, rappels ou validateurs distants.

<details>
<summary>Plus de détails</summary>

```python
fields.textbox(value="^name", lbl="Name", validate_notnull=True,
               validate_len="2:8", validate_len_error="Use 2 to 8 characters.")
```

Type `A`, puis quittez le champ : le message apparaît, tandis que le nom accepté reste `Ada`. Essayez plus de huit caractères : rien n'est tronqué. Type `Grace` et quittez le champ : les deux vues Data se mettent à jour et le message disparaît. Effacez le champ : le message obligatoire apparaît et Data reste `Grace`.

Activez **Valider pendant la saisie** pour utiliser `live=True`. Les mêmes règles s'exécutent maintenant à chaque modification, une fois la composition IME terminée. Sinon, les champs de texte se valident lors de leur événement change/blur normal ; les éditeurs de nombre/date/heure typés confirment également sur Entrée.

`validate_notnull` rejette null et la chaîne vide. Zéro et false sont des valeurs. `validate_len="2:8"` accepte 2–8 caractères, `"2:"` définit uniquement un minimum, `":20"` uniquement un maximum, et `"4"` nécessite une longueur exacte. La longueur compte les unités de chaîne JavaScript, comme dans la PoC existante ; ce n'est pas un compteur de graphèmes. Le texte vide optionnel satisfait à la règle de longueur, comme le montre la note. Aucun rognage ou normalisation n'est ajouté.

Les messages d'erreur peuvent être personnalisés avec `validate_notnull_error` et `validate_len_error`; ils sont marqués comme des chaînes localisables pour le futur service de localisation. Les règles et les messages peuvent suivre des pointeurs Data. La modification suivante utilise les règles actuelles. Changer un libellé ne rejette pas un brouillon invalide ; une valeur Data externe différente le remplace. La validation ne filtre pas les écritures effectuées directement par la logique de l'application.

Le message partagé pilote également ARIA et la validité personnalisée native. Gramlot reste le propriétaire de la règle ; `maxlength` n'est pas imposé car cela empêcherait l'entrée et l'inspection du brouillon invalide. La quantité obligatoire démontre que l'effacement d'un éditeur typé est rejeté tandis que zéro est accepté.

**Exemple de données:** `01-validation_data.tytx` fournit le Bag initial en Python et JavaScript. Les valeurs par défaut de l'interface initialisent l'état de l'interface utilisateur ; les liaisons gèrent les modifications ultérieures.

</details>

Un champ invalide conserve un fond rouge pâle. Son message flotte sans décaler les autres champs, puis s'estompe après environ deux secondes (pas d'animation avec mouvement réduit). Mettez le champ au point ou survolez-le pour relire le message ; Échap le masque. L'erreur et la dernière valeur Data acceptée persistent jusqu'à correction.
