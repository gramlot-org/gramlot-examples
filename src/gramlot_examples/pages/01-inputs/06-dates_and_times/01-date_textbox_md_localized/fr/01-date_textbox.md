# Champs de date

**Essayez:** Tapez domani et quittez le champ. Comparez les formats de date italiens long et court : ils représentent la même date civile.

Entrez une date calendaire ou un mot tel que oggi ou domani. Deux champs partagent une date civile.

**Utilise:** la collection d'entrée 0.3, labelbox, Data typé, locale de page et formatage Gramlot. Pas d'appels de point de terminaison ni moteur de validation.

<details>
<summary>Plus de détails</summary>

La locale de page est `it-IT`. Concentrez-vous sur un champ pour modifier sa date courte ; quittez-le pour voir son choix `format`. Essayez `18/10/2026`, `oggi` et `domani`. Des mots comme `ieri`, `oggi` et `domani` sont relatifs à aujourd'hui dans le navigateur, indépendamment de la date déjà dans le champ. Un `workdate="YYYY-MM-DD"` explicite peut être utilisé quand une application a délibérément besoin d'un jour de référence différent.

La valeur Data est un Python `date`, transporté en TYTX `D`; JavaScript la représente comme une Date en UTC minuit. Elle reste une date civile, indépendante du fuseau horaire de la page. `31/02/2026` n'est pas valide et ne change pas Data. Les expressions de période sont rejetées : ce champ modifie une date complète. Effacer écrit null ; Échap annule le brouillon. Le contrôle est d'abord un éditeur de texte ; la fenêtre contextuelle du calendrier du premier champ est décrite ci-dessous.

Rendez les champs en lecture seule ; essayez les variantes de mise en page des libellés à partir des Paramètres (⚙) dans le pied de page de la galerie. Les deux contrôles respectent le contrat labelbox partagé (`lbl_` et `box_`). Les cartes restent dans 24rem.

**Données d'exemple:** `01-date_textbox_data.tytx` fournit le Bag initial en Python et JavaScript. Les paramètres par défaut d'interface initialisent l'état de l'interface utilisateur ; les liaisons de données gèrent les modifications ultérieures.

</details>

Le premier champ ouvre aussi un calendrier (Alt+Bas ou son bouton). Le second utilise `calendar=False` pour conserver la modification de texte uniquement. Voir **Calendrier de date** pour la vue autonome et la liaison partagée.
