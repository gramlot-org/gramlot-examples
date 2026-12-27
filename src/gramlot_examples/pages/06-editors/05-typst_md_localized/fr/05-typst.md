# Typst et PDF

**Essayez ceci:** Modifiez l'exemple de document et inspectez son aperçu, puis générez le PDF. La compilation s'exécute localement ; cet exemple utilise des polices intégrées et aucune inclusion externe.

CodeMirror et `typstPreview` partagent la même chaîne Data. Le `typst`
optionnel inclut un Worker navigateur, un compilateur/moteur de rendu WASM et des polices locales. Il se situe en dehors de l'ensemble standard, cette page le déclare dans `gramlots`
(`gramlot.collections.typst` en Python, `@gramlot/gramlot/collections/typst` en JavaScript) ; les pages qui ne le déclarent pas ne chargent jamais le compilateur. La source et l'aperçu se trouvent côte à côte sur un large écran et s'empilent sur un écran étroit. SVG et PDF proviennent du brouillon actuel ; une erreur de syntaxe désactive le téléchargement et affiche le diagnostic du compilateur. La même page peut être exportée pour une utilisation sans serveur.

Le premier port prend en charge les documents autonomes, pas les inclusions du système de fichiers ou les paquets distants. La compilation du navigateur utilise Typst 0.14.2 ; la grammaire de l'éditeur prend en charge la syntaxe 0.15, donc une construction plus récente peut être mise en évidence mais rejetée par le compilateur. L'IDE ajoute les onglets Code et Aperçu à `.typ` documents ; l'enregistrement écrit toujours uniquement la source via la passerelle d'édition distante existante.

**Données d'exemple:** `05-typst_data.tytx` fournit le Bag initial en Python et JavaScript. Les valeurs par défaut de l'interface initialisent l'état de l'interface utilisateur ; les liaisons traitent les modifications ultérieures.
