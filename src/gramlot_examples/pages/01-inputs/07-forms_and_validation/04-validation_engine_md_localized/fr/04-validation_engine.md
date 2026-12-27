# Règles de validation

**Essayez:** Essayez un nom vide, une quantité de 11 et un email malformé. Comparez les brouillons avec les données acceptées, puis rendez l'avertissement email bloquant et réessayez.

Une groupBox étiquetée contient quatre blocs focalisés, chacun avec son propre formlet. Ils partagent le même `profile` Bag de données. Essayez les valeurs requises, la longueur, la normalisation, les règles conditionnelles, les avertissements et la validation asynchrone. L'icône de copie de groupe copie les `profile` Bag acceptés en TYTX ; son menu propose également JSON. Les brouillons invalides ne sont pas copiés. Le panneau des données acceptées extensible montre ce qui a réellement changé.

**Utilise:** la validation d'entrée partagée, les conditions Source, la logique nommée et l'appel RPC typé. Le point d'accès s'exécute également dans Worker sans serveur. Aucune base de données ni service d'enregistrement de formulaire.

<details><summary>Plus de détails</summary>

```python
group = main_content.groupBox(datapath="profile", copy=True, lbl="Profile")
fields = group.formlet(lbl_position="L")
fields.textbox(value="^.code", validate_case="upper", validate_regex="(?:^[A-Z]{2,6}$)")
fields.textbox(value="^.email", validate_email=True, validate_email_iswarning="^.strict:=!{}")
fields.textbox(value="^.nickname", validate_call="checkNickname")
fields.textbox(value="^.remote_name", validate_remote="check_name")
```

Effacez le nom ou le rendez-vous pour tester les valeurs requises. Écrivez plus de 40 caractères dans les notes. La livraison accepte un choix listé et ne peut pas être vide. La groupBox déclare `datapath="profile"` une fois ; son formlet l'hérite et les champs utilisent des `^.field` pointeurs relatifs. Le formlet aligne automatiquement les étiquettes à gauche sans largeurs d'étiquette fixées.

Essayez `abc` dans le Code : la valeur acceptée devient `ABC`. Effacez la valeur par défaut : elle devient Invité. La quantité rejette les valeurs en dehors de 0–10. Un email malformé est accepté avec un avertissement sauf si le commutateur de blocage est activé. La condition de longueur lit le `validate_enabled` paramètre résolu en tant que `enabled`.

Le rappel local réserve `admin`. Le point d'accès réserve `taken` et normalise les noms acceptés en majuscules. Il retourne un résultat de validation ; il n'écrit pas les données. Pendant qu'une requête est en attente, les données conservent leur dernière valeur. L'édition à nouveau, la modification des règles ou la suppression du champ rend l'ancienne réponse obsolète. Les erreurs de délai d'expiration et de transport rejettent le candidat.

`validate_onAccept` s'exécute après l'écriture des données. `validate_onReject` voit le candidat rejeté tandis que les données contiennent encore sa valeur précédente. La logique nommée reçoit `(node, {value, result, validations, userChange, ...parameters})`; les conditions/corps en ligne petites doivent provenir de Source activée. La syntaxe complète est documentée dans le guide du composant principal.

**Données d'exemple:** `04-validation_engine_data.tytx` fournit le Bag initial en Python et JavaScript. Les valeurs par défaut d'interface initialisent l'état de l'interface utilisateur ; les liaisons traitent les modifications ultérieures.

</details>

## Comparez les variantes

| Bloc | Que modifier | Que observer |
| --- | --- | --- |
| Valeurs requises et plages | Effacez le nom ou la date ; entrez la quantité 11 ; écrivez une longue note | Limites de valeur requises, de longueur et typées |
| Normalisation | Entrez `abc`; effacez la valeur par défaut | `ABC` et `Guest` devenir les valeurs acceptées |
| Avertissements et conditions | Modifiez les deux commutateurs, puis réessayez les champs | Le même candidat peut avertir ou échouer selon Data |
| Rappels et distant | Essayer `admin` et `taken`, puis les noms valides | Rappels locaux et une vérification serveur en attente |

`main` compose ces blocs. Chaque méthode affiche uniquement cette famille de déclarations ;
`accepted_values` affiche leurs résultats partagés. Ce sont des validations de champs en dehors d'une session de formulaire ; la leçon Form state affiche les brouillons, erreurs et enregistrements appartenant au formulaire.
