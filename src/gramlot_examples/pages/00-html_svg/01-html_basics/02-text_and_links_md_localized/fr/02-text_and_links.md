# Texte et liens

**Essayez ceci:** Suivez le lien local et comparez l'emphase, le texte cité et l'exemple de code. Le littéral <tag> reste du texte plutôt que de devenir un élément HTML.

Paragraphes, emphase et liens sur une même page. Vous apprenez comment combiner du texte et des éléments, tout en gardant le texte ordinaire sûr pour l'affichage.

**Utilise:** Source et HTML/SVG natif. Pas de liaison de données.

<details>
<summary>Plus de détails</summary>

**Objectif:** Composez du texte et des liens mixtes tout en préservant le texte littéral.

**Avant cette leçon:** [e01 · Hello World](01-hello_world.md). 

## Lisez la page

Le paragraphe contient du texte et `strong`, `em`, `span` et `a` enfants. Le `pre().code(...)` paire présente le code en tant que texte. Un lien de fragment utilise le HTML `id`, pas une étiquette Source.

```python
main_content.h3("A local destination", id="destination")
main_content.a("Jump back to the heading", href="#destination")
```

Python construit Source sur le serveur ; son équivalent JavaScript le construit sur Node/Bun ou dans un Worker autonome. Les liaisons, actions et toute logique s'exécutent dans le navigateur ; les chaînes Python contenant du JavaScript ne sont pas exécutées par Python.

## Essayez-le et prédisez le résultat

1. Trouvez le littéral `<tag>` texte : il est affiché, non transformé en élément.
2. Activez « Revenir au titre » : le navigateur accède à « Une destination locale ». Le lien des normes ouvre une page externe séparément.

## Modifiez-le et vérifiez-vous

Ajouter `main_content.h3("More", id="more")` et `main_content.a("Read more", href="#more")`.

**Réponse:** le nouveau lien accède au nouveau titre. Modifier uniquement `href` vers `#missing` ne crée pas de destination : les deux noms doivent correspondre.

## Limites et étape suivante

Le lien externe nécessite une connexion réseau. Les liens locaux sont une navigation native du navigateur, non un routeur Gramlot ou une demande de Source distant.

Continuer avec [e03 · Listes](03-lists.md). Voir aussi [référence de rédaction](https://gramlot.readthedocs.io/en/latest/docs/public/095-writing-pages.html) explique le contrat complet.

</details>
