# 5. Contenu de menu géré par le résolveur

Un menu possède son résolveur directement, sans `dataRemote` déclaration ou portée Data sséparée. Les deux entrées Exporter de la fenêtre contextuelle et de la barre d'outils utilisent :

```python
menu.menuline(caption="Export").menu(
    resolver="export_menu", resolver_document_id="^document.id",
    resolver_fail="^document.fail", cacheTime=30)
```

Le sous-menu se charge à l'ouverture. Les arguments du résolveur modifiés invalident son contenu ; les menus visibles se rechargent, tandis que les menus fermés attendent l'ouverture. Le comportement de cache RpcResolver existant s'applique. Un menu permanent avec un résolveur se charge au montage.

L'endpoint retourne une liste ordonnée `Bag`; les étiquettes de nœud sont des identités d'occurrence stables. Cette leçon retourne les trois types d'enregistrements :

```python
result.setItem("current", None, kind="command", command="documenti:export",
    parameters=dict(id=document_id, format="PDF"), disabled="^document.locked")
result.setItem("separator", None, kind="separator")
result.setItem("formats", formats_bag, kind="submenu", caption="Other formats")
result.setItem("recent", None, kind="submenu", caption="Recent documents",
    resolver="recent_menu", resolver_document_id=document_id)
```

Autres formats est un Bag imbriqué déjà fourni. Documents récents a son propre résolveur lazy, appelé à l'ouverture de ce sous-menu. Un sous-menu choisit une seule source de contenu. Un enregistrement de commande n'a pas de Bag enfant ; un séparateur n'accepte que son type.

Vérifiés, désactivés et masqués peuvent contenir `^` des liaisons de données dans les enregistrements retournés. Elles restent actives après le chargement et ne nécessitent pas de nouvelle demande. Les légendes sont du texte littéral ; les données du résolveur ne peuvent pas injecter de gestionnaires d'événements exécutables.

Essayez le document 0 pour **Nessuna voce**. Activez l'erreur du résolveur et ouvrez Exporter pour
**Impossibile caricare / Riprova**. La nouvelle tentative est explicite, non automatique. Désactivez l' erreur et rouvrez pour récupérer. L'endpoint et le schéma Bag sont visibles en Python ; les effets locaux du récepteur sont affichés dans logic.js.

## Lire la composition

`main` réutilise `commands` pour les deux présentations. `export_menu` retourne le premier Bag ; `recent_menu` est appelé uniquement à l'ouverture de son sous-menu. Gardez les trois responsabilités séparées : Python crée Source, l'endpoint retourne les données de menu, et la logique du navigateur gère une commande choisie.
