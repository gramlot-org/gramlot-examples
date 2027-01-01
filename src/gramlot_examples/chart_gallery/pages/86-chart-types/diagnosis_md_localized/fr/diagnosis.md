# Quand un graphique ne peut pas être dessiné

Supprimez une colonne dont un graphique a besoin et voyez ce qui la remplace.

## Essayez

Définir **Colonne de clôture** sur Aucun. Le chandelier a besoin de quatre mesures : à la place du graphique, un avis indique qu'il en a reçu trois. Appuyez sur **Plus d’infos**: la boîte de dialogue indique ce qui ne va pas, ce qui était attendu, ce qui a été reçu et comment le corriger, puis énumère les colonnes que le chandelier lit.

Définir **Mesures de la barre** sur Aucun. Un graphique en barres sans mesures ne dessine rien, donc il le dit.

Définir **Colonne de clôture** sur Volume. Le graphique est redessiné : l'élément vérifie simplement que chaque rôle a une colonne, pas ce que la colonne signifie.

## Lisez les déclarations

- `chartCandlestick(open=…, high=…, low=…, close='^.close')`: chaque mesure est son propre attribut. Ici `close` suit un chemin de données, le champ le change donc.
- `chartBar(measures='^.measures')`: une liste de mesures, séparées par des virgules.
- `filteringSelect(value='^.closeChoice', values='^.closeValues', separator='|')`: le champ conserve un code. Un code ne peut pas être vide, donc Aucun a le code `none`. Une `dataFormula` écrit la chaîne vide dans `.close` pour `none`. Le séparateur `|` garde `open,close` comme un seul code.
- Le Builder rejette un élément sans attribut obligatoire. Une valeur qui arrive à l'exécution, comme un `close`vide, est vérifiée quand le graphique est dessiné.
- Un avis d'erreur a une icône rouge ; un avis qui informe uniquement, comme pas de données à afficher, en a une grise.

## Ce que cela enseigne

Un graphique qui n'est pas dessiné dit toujours pourquoi. L'explication provient de la syntaxe que chaque type de graphique déclare.
