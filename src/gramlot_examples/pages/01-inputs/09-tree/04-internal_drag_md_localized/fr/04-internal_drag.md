# Copier les nœuds d'arbre avec glisser-déposer

**Essayez ceci:** Faites glisser un document sur Inbox ou Projects, puis développez ce dossier. Une copie apparaît là et l'original reste en place ; l'archive verrouillée rejette le dépôt.

Faites glisser Project brief ou Meeting notes sur Inbox ou Projects, puis ouvrez ce dossier. L'archive verrouillée rejette la même charge. Le dépôt sur un document copié le rejette également : seuls les deux dossiers accessibles en écriture acceptent les documents.

## Données d'abord

Python déclare les Bags et les deux arbres. `onDrag` ajoute un `app/document` snapshot ; l'arbre fournit également `text/plain`, `nodeattr` et `treenode`. `dropTypes` sélectionne la charge utile de l'application, `dropTags` nécessite la balise de document et `dropTargetCb` vérifie le nœud cible réel. La vérification s'exécute à nouveau au relâchement.

`onDrop` copie dans le Bag du nœud de destination avec `setItem`. L'arbre réagit à ce changement de donnée. Il n'y a pas de manipulation DOM ou de déplacement/copie automatique dans le framework. Répéter une copie utilise la même clé de document et met à jour son entrée existante.

## Conclusion

`effectAllowed='copy'` et `dropEffect='copy'` conviennent de l'opération du navigateur. `onDragEnd` met à jour l'état du geste ; la notification locale à Source `endDrag` suit même si ce rappel échoue. L'effet du navigateur ne certifie pas le succès de l'opération d'application. Un dépôt accepté publie également Source-local `onDrop` avant la fin de l'action. Les erreurs de rappel sont signalées et les retours transitoires sont nettoyés ; les changements de donnée déjà apportés ne sont pas annulés.

Cet incrément gère le glisser natif de la souris dans une page/renderer. Les fenêtres de navigateur séparées de la même application, les rappels typés, les aperçus Source personnalisés et les fichiers externes ne sont pas implémentés ici. Les interactions de glisser au toucher et au clavier ne sont pas incluses. Les charges doivent utiliser les valeurs TYTX prises en charge ; les valeurs JavaScript imbriquées non prises en charge restent un cas limite de dépendance différé.

**Données d'exemple:** `04-internal_drag_data.tytx` fournit le Bag initial en Python et JavaScript. Les paramètres par défaut de l'interface initialisent l'état de l'interface utilisateur ; les liaisons gèrent les modifications ultérieures.
