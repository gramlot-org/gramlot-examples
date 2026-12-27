# groupBox : regrouper les champs et copier les données

**Essayez ceci:** Modifiez le client, puis utilisez la commande de copie du groupe. Seul ce chemin de données est copié ; la note de l'autre groupe est exclue. TYTX préserve les types.

Regroupez les données client sous un titre. Copiez TYTX avec ses types ou choisissez du JSON brut dans le menu de copie.

**Utilise:** les collections d'entrées 0.3 et de mise en page, labelbox et les liaisons Source/Data. Aucune base de données, service d'enregistrement de formulaire ou points de terminaison.

<details>
<summary>Plus de détails</summary>

`groupBox` fournit un titre autour des enfants Source à fente. `lbl_variant="underline"` fournit un titre plus léger. `copy=True` lit le Bag actuel au niveau explicite du groupe `datapath`, y compris les données imbriquées. Le texte du presse-papiers par défaut est TYTX, préservant les types pris en charge et les attributs de nœud. Le choix JSON du menu utilise les valeurs du Bag comme un objet ordinaire ; il omet les attributs de nœud et peut perdre les distinctions de type. Il ne copie pas le texte rendu, les brouillons rejetés ou les données non liées. Le navigateur doit autoriser l'écriture du presse-papiers ; une opération refusée est signalée à côté de l'action de copie sans modifier les données.

**Exemples de données:** `06-group_box_data.tytx` fournit le Bag initial en Python et JavaScript. Les paramètres par défaut de l'interface initialisent l'état de l'interface utilisateur ; les liaisons gèrent les modifications ultérieures.

</details>

## Titre sélectionnable

Ouvrez le petit chevron à côté de **Note interne** et choisissez **Note publique**. `lbl_values` fournit `code:Caption` choix ; `lbl_value="^other.kind"` lit et écrit le code dans les données. Le titre affiche sa légende. La note et son widget restent inchangés : la sélection d'un titre ne remplace pas le contenu. Le même menu Labelbox fonctionne sur les composants HTML et input ordinaires. Un `lbl` reste un libellé fixe.
