# Composez une scène SVG

**Essayez ceci:** Trouvez les maisons, arbres et fleurs répétés. Chaque petite méthode reçoit une position ; les boucles réutilisent ces méthodes pour créer une scène.

Une scène SVG assemblée à partir de petites parties. Vous apprenez comment les groupes et les méthodes de construction de pages réutilisables maintiennent un grand dessin facile à suivre.

**Utilise:** Source et HTML/SVG natif. Pas de liaison de données.

<details>
<summary>Plus de détails</summary>

**Objectif:** Réutilisez les méthodes de construction Source pour composer une scène.

**Avant cette leçon:** [e03 · Listes](../01-html_basics/03-lists.md), [e08 · Formes SVG](01-svg_shapes.md). 

## Lisez la page

`house`, `tree` et `flower` remplissez un groupe dans le même SVG. Une transformation déplace l'ensemble du groupe, de sorte que ses coordonnées enfants restent locales.

```python
for x in (115, 330):
    self.house(drawing, x)
# Inside house:
group = drawing.g(transform=f"translate({x} 0)")
```

Python construit Source sur le serveur ; son équivalent JavaScript le construit sur Node/Bun ou dans un Worker autonome. Les liaisons, actions et toute logique s'exécutent dans le navigateur ; les chaînes Python contenant du JavaScript ne sont pas exécutées par Python.

## Essayez et prédisez le résultat

1. Comptez deux maisons, trois arbres et trois fleurs.
2. Comparez les deux maisons : leurs déclarations enfants sont partagées ; seule la translation du groupe diffère.

## Modifiez-le et vérifiez

Changez les positions des maisons à `(115, 330, 210)` et rechargez.

**Réponse:** trois maisons sont construites. Celle ajoutée peut chevaucher le décor existant : une boucle réutilise les déclarations mais ne résout pas automatiquement la mise en page. Essayez une viewBox plus large ou un repositionnement délibéré.

## Limites et étape suivante

Ce sont des méthodes ordinaires d'aide Page construisant Source, pas un registre de recettes ou une API de composants. La scène est statique.

Continuez avec [e10 · Cartes avec icônes](../04-page_composition/01-cards_with_icons.md). Voir aussi [la référence de création](https://gramlot.readthedocs.io/en/latest/docs/public/095-writing-pages.html) explique le contrat complet.

</details>
