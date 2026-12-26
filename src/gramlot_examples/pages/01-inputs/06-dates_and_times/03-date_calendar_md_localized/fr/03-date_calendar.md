# Calendriers intégrés et fenêtres contextuelles

**Essayer ceci:** Choisissez un jour dans le calendrier intégré, puis ouvrez la fenêtre contextuelle. Les deux calendriers et le champ de texte suivent la même date.

Choisissez un jour ou tapez une date. Le calendrier intégré, la fenêtre contextuelle et le champ texte seul partagent la même valeur Data. Découvrez quand utiliser un calendrier à côté de la page ou à l'intérieur d'un champ de date.

**Utilise:** la collection d'entrée 0.3, labelbox et les liaisons Data typées. Pas de points de terminaison, de magasins ou de moteur de validation.

<details>
<summary>Plus de détails</summary>

```python
fields.dateTextBox(value="^date", lbl="With popup")
fields.dateTextBox(value="^date", lbl="Text only", calendar=False)
fields.dateCalendar(value="^date", lbl="Choose a day")
```

`dateTextBox` possède un bouton calendrier par défaut (`calendar=True`). `dateCalendar` affiche le même calendrier directement dans la page. Les trois déclarations utilisent le même pointeur : choisir ou taper une date met à jour chaque vue. Data contient une date civile (`D`), jamais la légende formatée. **Effacer** écrit null ; **Aujourd'hui** et l'entrée en langage naturel utilisent la date locale actuelle dans le navigateur. La valeur d'exemple initiale ne définit pas le jour de référence. Une application peut explicitement fournir `workdate` quand une date de travail différente est envisagée.

Utilisez les flèches pour parcourir les mois. Dans la grille des jours, les touches fléchées se déplacent par jour/semaine, Début/Fin se déplacent vers lundi/dimanche, PageUp/PageDown changent de mois, et Entrée ou Espace sélectionnent. La navigation seule laisse Data inchangé. Alt+Bas ouvre le calendrier du champ de texte ; Échap le ferme et reporte le focus sur le champ. Une sélection dans une fenêtre contextuelle valide immédiatement la date. Le texte invalide reste un brouillon jusqu'à correction ou annulation.

Le calendrier a des semaines commençant lundi ; les légendes mois/jour suivent les paramètres régionaux de la page (`it-IT` ici). **Lecture seule** verrouille les trois contrôles. Utilisez les Paramètres (⚙) dans le pied de page de la galerie pour comparer les positions des étiquettes. Le calendrier partage le `lbl_position`, `lbl_` et `box_` contrat des autres entrées. Les cartes restent dans 24rem et les champs de texte dans 14rem.

**Données d'exemple:** `03-date_calendar_data.tytx` fournit le Bag initial en Python et JavaScript. Les valeurs par défaut de l'interface initialisent l'état de l'interface utilisateur ; les liaisons gèrent les modifications ultérieures.

</details>
