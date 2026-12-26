# Expressions de liaison

**Essayez ceci:** Modifiez le nombre et comparez sa largeur CSS et son texte formaté. La présentation change ; le nombre stocké conserve son type.

Redimensionnez une barre, activez un champ et affichez un montant. Les mêmes données typées pilotent les trois : vous apprenez quand produire du texte et quand conserver un booléen ou un nombre.

**Utilisations:** Source, Data, pointeurs d'attribut et le formateur de page. Aucun Web Component ou appels d'endpoint. Les leçons antérieures conservent leur portée de publication.

**Essayez-le:** entrez 80 dans Width, puis effacez-le. Activez Draft pour modifier Name. Modifiez Amount et comparez le texte affiché avec le titre affiché au survol.

<details>
<summary>Plus de détails</summary>

## Une valeur, un modèle

Un nombre devient du texte CSS avec un modèle après le pointeur :

```python
main_content.div(width="^.width:{}px")
```

Lire `.width`, puis remplacer `{}` dans le texte après `:`. Un nombre Data 38 devient la chaîne CSS `38px`; Data contient toujours 38. Le texte ordinaire `${...}` est littéral : `width="${pixels}px"` définirait cette chaîne exacte et ne lirait rien. Pour utiliser un autre attribut du même nœud, écrivez son nom dans une fente après le `:`, comme [c16 · Projection d'attribut](../03-events/03-attribute_projection.md) l'indique.

## Une expression conserve son type de résultat

```python
state.textbox(lbl="Name", id="name-input", value="^.name", readonly="^.draft:=!{}")
```

Après `:=` vient une expression JavaScript. Si Draft est false, `!{}` est true : Name est en lecture seule. Avec Draft true, elle devient modifiable. `:!{}` créerait du texte à la place, ce qui n'est pas le résultat booléen prévu.

Gardez `value` comme pointeur simple : les transformations de suffixe ne sont pas autorisées sur la valeur du widget. Elles ne définissent pas comment convertir le texte édité en Data.

## Formater d'abord, masquer ensuite

Pour le contenu d'un paragraphe, les attributs ordinaires sont le choix le plus clair :

```python
main_content.p("^.amount", format="0.00", mask="Total: {} €")
```

`format` produit le texte du nombre en utilisant la locale de la page ; `mask` enveloppe ce texte. Cette page déclare `locale = "it-IT"`, donc 1234,5 s'affiche comme `Total: 1234,50 €`.

Pour un attribut tel qu'un tooltip, utilisez le même formateur dans une expression :

```python
main_content.p("Amount tooltip", title="^.amount:=_F({}, {pattern: '0.00', mask: '{} €'})")
```

Le premier `{}` passe le montant typé. Le `'{} €'` entre guillemets est le masque passé à `_F`; ce n'est pas un autre espace réservé de pointeur. `_F` appelle le `gramlot.format` de cette page et ne crée pas de fonction globale.

## Valeurs vides

Un espace réservé de modèle ordinaire nécessite une valeur non vide. Null ou une chaîne vide rend le modèle entier null ; la destination applique son comportement null habituel. `0` et `False` sont des valeurs valides. Utilisez `{?}` pour permettre explicitement une chaîne vide, par exemple `title="^.name:Customer: {?}"`. Il n'admet toujours pas null.

Les expressions reçoivent des valeurs typées, y compris null. Le `mask` autonome enveloppe du texte formaté ; `gramlot.format(None)` retourne du texte vide sans appliquer le masque.

**Exercice:** modifier uniquement `readonly="^.draft:=!{}"` vers `readonly="^.draft"`. **Résultat:** la case à cocher a désormais l'effet inverse ; la liaison de nom ne change pas.

**Données d'exemple:** `06-pointer_transforms_data.tytx` fournit le Bag initial en Python et JavaScript. Les valeurs par défaut d'interface initialisent l'état de l'interface utilisateur ; les liaisons gèrent les modifications ultérieures.

</details>
