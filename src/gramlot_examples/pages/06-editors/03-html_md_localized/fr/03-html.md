# Éditeur HTML

**Essayez ceci:** Modifiez le code, puis basculez vers Aperçu et Texte enrichi. Les trois vues partagent un brouillon unique ; l'aperçu affiche le HTML sans exécuter ses scripts.

`codeMirror`, `htmlPreview` et `htmlEditor` effectuez une liaison vers la même chaîne HTML dans Données. L'aperçu utilise une iframe bac à sable sans exécution de script. Jodit modifie le body ; le contenu head, les attributs du document et les blocs body protégés survivent aux modifications visuelles. Les blocs protégés doivent être modifiés dans le Code. Les modifications enrichies utilisent la sérialisation DOM, donc le formatage de la source HTML peut changer. Aucune des vues n'exécute Python ou JavaScript.

**Exemples de données:** `03-html_data.tytx` fournit le Bag initial en Python et JavaScript. Les valeurs par défaut de l'interface initialisent l'état de l'interface utilisateur ; les liaisons gèrent les modifications ultérieures.
