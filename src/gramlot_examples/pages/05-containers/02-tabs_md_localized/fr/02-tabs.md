# Onglets

**Essayez:** tapez un nom de client d'une lettre, basculez vers Notes et revenez. Le brouillon invalide reste dans le même champ; la valeur Data acceptée reste inchangée.

## Basculer, puis fermer

Chaque enfant déclare un `pageName` et un `title`:

```python
tabs = pane.tabContainer(selectedPage="^.page", height="240px")
customer = tabs.contentPane(pageName="customer", title="Customer")
customer.textbox(value="^.name", lbl="Name")
```

Basculer entre les onglets masque un panneau sans supprimer ses contrôles ou ses modifications inachevées. Fermer un `closable=True` panneau supprime sa Source et ses contrôles. Ces opérations sont différentes: aucune ne supprime automatiquement l'enregistrement Data.

Écrivez quelque chose dans **Notes**, basculez et revenez. Ensuite, fermez Notes. La
**Saved notes** ligne conserve le texte. Rechargez pour recréer le panneau fermé.

## Options

La section **Options** réduite contrôle l'espace de travail principal:

- **Page sélectionnée** change la `selectedPage`liée; les clics sur les onglets la mettent à jour aussi.
  `selected` rapporte l'index de base zéro.
- **Présentation** choisit des onglets formés ou un trait de soulignement. **Position de l'onglet** choisit
  haut, bas, gauche ou droite. **Alignement** positionne les étiquettes le long de ce côté.
- **Messages non lus**, **Couleur du badge** et **Icône Notes** mettent à jour l'onglet même quand
  son panneau est masqué.
- **Empêcher la fermeture de Notes** fait que `onClose` refuse la fermeture. Désactivez-le pour fermer.

**Bordure imbriquée** montre qu'un onglet peut contenir une autre mise en page: redimensionnez sa région Tools, réduisez son tiroir, ou modifiez le même nom de client accepté.

## Événements et référence visuelle

**Inspecter les événements de conteneur** rapporte le masquage, l'affichage, la sélection, la fermeture et la fermeture. Les contrôleurs enregistrent ces messages dans Data; le simple basculement entre onglets n'a besoin d'aucun contrôleur d'application.

**Comparez les styles, positions et alignements des onglets** contient la référence avancée: 8 cartes pour deux styles sur quatre côtés, puis 6 pour l'alignement horizontal/vertical. Tous restent des éditeurs fonctionnels. Leur sélection est indépendante, tandis que leurs champs partagent les chemins Data relatifs. Les bandes gauche/droite conservent leur texte horizontal. Si une bande est trop courte, ses étiquettes défilent.

## Lisez le code

`main` compose les options, l'espace de travail, le rapport d'événement et la référence. Les trois panneaux de l'espace de travail ont des méthodes séparées. `variant_card` est réutilisé par deux boucles: il n'y a pas 14 définitions de panneau copiées. Vous pouvez commencer par `workspace` et ses trois méthodes de panneau; les autres méthodes démontrent un comportement optionnel.

`02-tabs_data.tytx` fournit des valeurs d'exemple. L'interface `default` les attributs initialisent les options; les liaisons gèrent les changements ultérieurs. Les 14 cartes de référence et l'espace de travail principal conservent leurs fonctionnalités d'origine.
