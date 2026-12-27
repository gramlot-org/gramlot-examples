# Page sémantique

**Essayez ceci:** Utilisez Story et Notes pour naviguer entre les sections. Comparez header, navigation, main, article et footer avec la structure de la source.

Une page avec un en-tête, une navigation, un contenu principal et un pied de page. Vous apprenez comment HTML confère un rôle à chaque partie et comment les liens mènent à des sections de la page.

**Utilisations:** Source et HTML/SVG natif. Aucune liaison de données.

<details>
<summary>Plus de détails</summary>

**Objectif:** Construire des régions sémantiques et connecter la navigation à leurs ID.

**Avant cette leçon:** [e02 · Texte et liens](02-text_and_links.md), [e03 · Listes](03-lists.md). 

## Lire la page

La Source déclare `header`, `nav`: un repère principal, un `article`, un `aside` et `footer`. `aria_label` nomme la navigation. Les liens Story et Notes ciblent `id="story"` et `id="notes"`.

```python
nav.a("Story", href="#story")
article = main_content.article(id="story", class_="stack")
```

Ici `main_content` est une variable d'élément, distincte de la méthode Page `main(root)`.

Python construit Source sur le serveur ; son équivalent JavaScript le construit sur Node/Bun ou dans un Worker autonome. Les liaisons, les actions et toute logique s'exécutent dans le navigateur ; les chaînes Python contenant du JavaScript ne sont pas exécutées par Python.

## Essayez-le et prédisez le résultat

1. Activez Notes, puis Story. Chaque lien cible sa section dans l'aperçu.
2. Inspectez la Source : les cartes visuelles et les repères sémantiques sont des déclarations, pas un modèle HTML distinct.

## Modifiez-le et vérifiez-vous

Ajouter `main_content.article(id="references").h2("References")` et un lien de navigation avec `href="#references"`.

**Réponse:** une troisième destination apparaît ; le navigateur gère le saut. Ajouter un lien seul ne créerait pas un article.

## Limites et étape suivante

Le balisage de repère ne prouve pas en lui-même l'accessibilité d'une application entière. Cette leçon n'a pas de routeur client ni de base de données.

Continuer avec [e05 · Tableaux](05-tables.md). Voir aussi [la référence de création](https://gramlot.readthedocs.io/en/latest/docs/public/095-writing-pages.html) explique le contrat complet.

</details>
