# Comparer les profils de thème

Entrez un nom de client sans enregistrer. Choisissez **Blueprint** dans **Thème de base**, puis **Pillow**.
Comparez la hauteur des champs, le rayon des coins et l'espacement de la barre d'outils. Revenez à **Standard**
et vérifiez que le brouillon est toujours là.

L'aperçu appelle `gramlot.dom.mountIndexTheme("look")` au démarrage. Le sélecteur lit les thèmes disponibles depuis `look.style.names` et écrit la sélection vers `look.style.name`: les mêmes liaisons utilisées par Settings. Le thème change la présentation tandis que le nom du client reste dans Data. L'enregistrement est local à cet exemple.

Pour comparer les traitements des boutons, ouvrez [Comparer les apparences](12_appearances.md).
