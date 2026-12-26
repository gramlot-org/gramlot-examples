# Éditeur Markdown

**Essayez ceci:** Modifiez un titre et comparez Code, Aperçu et Texte enrichi. Les vues partagent le même Markdown ; utilisez Code pour les blocs complexes.

`codeMirror`, `markdownPreview` et `markdownEditor` lier à une chaîne Markdown unique. ProseMirror édite les blocs pris en charge et fournit Gras, Italique, Code, Annuler et Refaire. Les tableaux, le code HTML intégré, le barré et les blocs de liste de tâches conservent leur source sous forme de blocs opaques ; utilisez Code pour les modifier. Les documents avec frontmatter ou définitions de références sont conservés comme un seul bloc. La syntaxe prise en charge est normalisée après l'édition enrichie. Annuler jusqu'à l'état initial restaure la source d'origine exactement.

L'aperçu affiche le Markdown à l'aide de markdown-it avec le HTML désactivé dans une iframe bac à sable. Il n'exécute pas les scripts de page. Dans l'IDE, Enregistrer/Rétablir et la sauvegarde au clavier opèrent sur le même document, et l'historique suit la vue active.

Activer **Autoriser le code HTML intégré** pour afficher le code HTML intégré dans l'aperçu Markdown. Il est désactivé par défaut. La sortie activée est purgée pour supprimer les scripts et les gestionnaires d'événements, et utilise toujours une iframe bac à sable. Le texte enrichi préserve le code HTML d'origine sous forme de blocs source ; modifiez leur balisage dans Code. Basculer cette option ne change pas le document ni ne réinitialise l'historique d'annulation.

**Données d'exemple:** `04-markdown_data.tytx` fournit le Bag initial en Python et JavaScript. Les valeurs par défaut d'interface initialisent l'état de l'interface utilisateur ; les liaisons gèrent les modifications ultérieures.
