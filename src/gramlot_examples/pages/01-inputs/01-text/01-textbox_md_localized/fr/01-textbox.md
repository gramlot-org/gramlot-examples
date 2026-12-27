# HTML et composants

**Essayez ceci:** modifiez l'un des trois noms. Ils partagent `customer` dans le Data Bag. Utilisez soit **Effacer le nom** bouton : les deux déclarations mettent à jour cette même valeur.

## Deux façons de déclarer un contrôle

| Balise HTML | Composant Gramlot |
| --- | --- |
| `input(type="text", value="^customer")` | `textbox(value="^customer")` |
| `html_button("Clear", connect_onclick="this.SET('customer', '')")` | `button("Clear", action="this.SET('customer', '')")` |

Une balise HTML expose un élément du navigateur. Un composant ajoute une interface Gramlot pour des comportements tels que la validation, l'état du champ ou les options de commande. Utilisez le `html_`
préfixe quand le nom HTML sélectionnerait autrement un composant, comme avec
`html_button` et `button`. `input` nomme déjà la balise HTML.

Les deux sont créés dans Source. Les deux peuvent se lier aux Data. Aucun code d'application ne lit le DOM pour copier les valeurs entre les contrôles.

## Les étiquettes et les styles sont partagés

Ouvrir **Options** et changez la position de l'étiquette. La première entrée HTML et la première textbox utilisent le même `lbl` et `lbl_position` mécanisme : une labelbox enveloppe le contrôle. Les étiquettes ne sont pas exclusives aux composants.

Les attributs de style peuvent être écrits séparément : `width="100%"`, `padding="8px"`,
`color="..."`. `lbl_` cible l'étiquette, `box_` l'enveloppe, et `box_l_` / `box_c_`
les conteneurs d'étiquette/contrôle. Ici `box_c_width="100%"` permet au contrôle d'utiliser son espace disponible.

Activer **Mettre à jour en cours de frappe** désactivé, modifiez un nom, puis quittez le champ. Les Data changent sur `change` au lieu de chaque frappe. **Lecture seule** arrête la frappe ; cela n'arrête pas les mises à jour des Data, les deux boutons Effacer mettent toujours à jour les champs.

## Lire le code

`main` compose la comparaison. `html_controls`, `components` et `options` construisent chacun une partie. La deuxième textbox conserve le test de liaison à deux composants original ; l'entrée HTML ajoute la comparaison sans créer un deuxième enregistrement.

`01-textbox_data.tytx` fournit l'exemple de client. `default` initialise uniquement les options de l'interface. Cette page présente les composants ; les leçons de validation et de bouton démontrent leurs comportements plus riches séparément.
