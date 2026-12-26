# Page connectée

**Essayez ceci:** Modifiez la quantité et les options, puis demandez un devis. Le total local suit les modifications immédiatement ; le dernier devis du serveur reste visible jusqu'à la prochaine demande réussie.

Un petit formulaire de commande combine des champs, un total et un aperçu SVG. Commencez par la **partie locale 0.2.0**, où les liaisons et les contrôleurs mettent à jour la page.

Après **Point de terminaison** et **Appeler au clic**, revenir à la **section de devis 0.2.14**. Il envoie les mêmes entrées uniquement lorsque vous demandez un devis ; une demande échouée conserve le devis précédent.

**Utilise:** La liaison locale et les contrôleurs d'abord ; les appels de point de terminaison avec `dataRpc` plus tard. La disposition du module provient de 0.2.5. Aucune persistance de commande.

<details>
<summary>Plus de détails</summary>

**Objectif:** Expliquez d'abord la page locale, puis revisitez les mêmes entrées pour demander un résultat serveur et gérer son échec.

**Avant cette leçon:** [b03 · Setters et valeurs par défaut](../../02-binding/01-paths_and_updates/03-setters_and_defaults.md), [b05 · Case à cocher et bouton radio](../../02-binding/02-editing/02-checkbox_radio.md), [b07 · SVG lié](../../02-binding/03-presentation/02-bound_svg.md), [b08 · Figer](../../02-binding/01-paths_and_updates/04-freeze.md), [c01 · Formule](../01-logic/01-formula.md), [c03 · Logique nommée](../01-logic/03-named_logic.md), [c06 · Contrôleur de bouton](../02-actions/01-button_controller.md). Ces prérequis soutiennent l'étape locale. Retournez à la section 0.2.14 uniquement après [c09 · Point de terminaison](../../04-rpc/01-server_calls/01-endpoint.md) et [c11 · Appeler au clic](../../04-rpc/01-server_calls/03-call_on_click.md).

## Lire la page

C'est l' **histoire locale 0.2.0**, avec l'arrangement du module Logic maintenu en 0.2.5. L'exemple d'accompagnement initialise la légende, les indicateurs radio et le choix de cadeau ; les valeurs par défaut initialisent la quantité et l'édition en direct. Les formules dérivées total/rayon et le `paint` contrôleur nommé sélectionne la couleur. Le bouton Appuyer gère son événement tandis que la barre de commande gère le gel et le dégel ; la Logic trouve les `later` et `notes` nœuds par leur `nodeId` avec `gramlot.src.builder.nodeById`.

```python
pane.dataFormula(".total", "quantity * (large ? 3 : 1) + (gift ? 5 : 0)",
                 quantity="^.quantity", large="^.size.large", gift="^.gift", _init=True)
```

La légende provient de `01-end_to_end_data.tytx` avant le rendu. Elle n'arrive pas en retard sur un réseau. Les sections SVG et gel sont une profondeur locale facultative : aucune n'est requise pour la demande de serveur ultérieure. Laissez seule la section de devis séparément étiquetée lors de ce premier passage ; elle n'envoie aucune demande au démarrage ou lors de modifications de champs.

Python construit Source sur le serveur ; son homologue JavaScript le construit sur Node/Bun ou dans un Worker autonome. Les liaisons, les actions et toute Logic s'exécutent dans le navigateur ; les chaînes Python contenant du JavaScript ne sont pas exécutées par Python. Lisez l'onglet **logic.js** de la galerie (la classe Logic de `01-end_to_end.js`) à côté de la source Python.

## Essayez et prédisez le résultat

Premier passage : core 0.2.0, en utilisant uniquement les sections locales.

1. Initialement, attendez « L'histoire d'une page », quantité 2, Petit, pas de cadeau, total 2 et rayon 28.
2. Choisissez Grand, puis Emballage cadeau : le total devient 11, le rayon 64, et la peinture rend le cercle rouge car le total est supérieur à 10.
3. Appuyez avec Maj : « Appuyé 1 fois » et « avec Maj ». Figez, supprimez une note, puis dégelez : la liste passe de deux notes visibles à une au dégel.

## Modifiez-le et vérifiez-vous

Rechargez et changez la quantité à 3, en quittant le champ, tandis que Petit et pas de cadeau restent sélectionnés.

**Réponse:** total 3 et rayon 32. Puis sélectionnez Grand : total 9 et rayon 56. Expliquez la chaîne entrée → Données → formule → pointeur SVG ; il n'y a pas de routine explicite de mise à jour du cercle.

## Retour après c09/c11 : l'étape du serveur 0.2.14

Rechargez avant cet essai. La première étape reste au-dessus : le même formulaire possède la quantité, la taille et le cadeau, et la formule locale pilote toujours total/rayon/couleur. La nouvelle section déclare un bouton et un affichage de résultat/erreur séparé :

```python
quotes.button("Request quote", type="button", id="request-quote").dataRpc(
    "quote", result_path=".quote", quantity="=.quantity",
    large="=.size.large", gift="=.gift",
    _onResult="this.SET('.quote_error', null)",
    _onError="this.SET('.quote_error', error.code + ': ' + error.message)")
```

`quote` est une méthode de point de terminaison sur Page, non sur Logic du navigateur. Python utilise
`@endpoint`; JS utilise `Page.registerEndpoint('quote')`. Il rejette null ou une quantité inférieure à un, puis retourne un nombre. L'hôte exécute cette méthode (dans l'environnement JS autonome, le Worker est cet hôte). Il ne sauvegarde pas une commande.

Les `=` arguments sont lus quand le bouton demande un devis. Ils ne déclenchent pas de demandes lors des modifications et ne sont pas des copies figées des valeurs initiales. `result_path`
écrit `.quote`; l'affichage suit `^.quote`. Une réponse réussie efface l'erreur précédente via `_onResult`. Un échec écrit `.quote_error` via
`_onError` et laisse le dernier devis réussi inchangé. **Le devis du serveur est un instantané, non une promesse active pour les champs actuellement modifiés.**

### Prédire, demander, échouer et récupérer

1. Après rechargement, le total local est 2 et le devis du serveur/l'erreur de demande sont vides.
   Aucun `quote` appel de point de terminaison n'a été exécuté.
2. Demander un devis : attendez 2. Choisissez Grand et Emballage cadeau : le total local devient 11,
   mais le devis du serveur reste 2. Demandez à nouveau : il devient 11.
3. Définissez la quantité à 0, quittez le champ et demandez : le total local est 5, le serveur
   affiche `application_error: Choose at least one item`, et son dernier devis
   reste 11. L'effacement de la quantité envoie également null et est refusé par ce point de terminaison.
4. Réglez la quantité sur 3, quittez le champ et envoyez la demande. Le devis doit être de 14, sans
   erreur. Le SVG existant et les contrôles locaux continuent de fonctionner pendant toute la séquence.

Si vous inspectez le trafic réseau, comptez uniquement `contentType: data`, `name: quote`: le chargement initial de Source est un appel différent. Dans un environnement Worker, la requête utilise son transport, pas nécessairement HTTP.

### Exercice indépendant de modification de source

Ajouter des frais de livraison fixes de 4 au **nombre retourné du endpoint uniquement**:

```python
return quantity * (3 if large else 1) + (5 if gift else 0) + 4
```

Dans l'équivalent JS, ajouter `+ 4` à `quote`l'expression de retour de. Conserver la formule locale, la déclaration de requête et l'affichage lié inchangés. Recharger, choisir Large et Gift wrap à la quantité 2, puis demander.

**Réponse:** le total local reste 11; le devis du serveur devient 15. Aucun nouvel écouteur d'événement, sérialisation de requête ou contrôleur de copie de résultat n'est nécessaire. La quantité 0 est toujours refusée et préserve 15. Restaurer le endpoint original après l'exercice. Les deux calculs sont délibérément conservés pour comparer l'aperçu client et le résultat hôte, non proposés comme une implémentation de tarification de production partagée.

## Le même exemple entre les étapes

| Étape | Ce qui s'exécute | Ce que l'apprenant rédige |
| --- | --- | --- |
| 0.2.0 histoire locale | Liaisons navigateur, formule, logique de peinture/bouton nommée | Un calcul local; les pointeurs le réutilisent pour le texte et SVG. Aucun devis serveur n'existe à cette étape. |
| 0.2.5 disposition de module maintenue | Logique navigateur nommée à côté de la Page Python | Un module Logique partagé pour les deux pages de langue; ceci change l'organisation, pas le résultat local antérieur. |
| 0.2.14 extension | Un endpoint Page quand le nouveau bouton s'exécute | Règle de endpoint, `dataRpc`, pointeur de résultat et petits rappels d'erreur/succès. Gramlot possède le transport et l'assignation de résultat. |

La préservation de l'étape antérieure rend la responsabilité ajoutée visible. La page ultérieure a plus de code total car elle en fait davantage; la simplification est que l'appel de l'hôte ne nécessite pas de tuyauterie de requête d'application ni de synchronisation manuelle de l'affichage des résultats. Le endpoint ne remplace pas une formule locale tout à fait adéquate juste pour raccourcir l'exemple.

À **0.2.16**, comparer [c12 · Remote](../../04-rpc/02-remote_data/01-remote.md)
quand l'hôte doit construire un fragment Source, ou [c14 · Data remote](../../04-rpc/02-remote_data/03-data_remote.md)
quand une valeur Data doit se charger tardivement lors de la lecture. Cette action de devis explicite a besoin d'une valeur maintenant, donc elle utilise `dataRpc`; la page ne combine pas les trois mécanismes.

## Limites et étape suivante

Ceci est un exemple pédagogique d'arithmétique, non une persistance, une réservation de stock ou un flux de commande de production. Une Page serveur est nouvelle à chaque requête ; les paramètres de la requête portent les valeurs et les Data du navigateur conservent l'instantané retourné. Il n'existe ni Source distant ni résolveur paresseux dans c08. Les formules/callbacks en ligne requièrent le profil CSP indiqué. La fermeture/libération libère les fournisseurs/écouteurs ; la leçon ne qualifie pas chaque cas limite de timing, de transport ou de cycle de vie.

À la **première passe locale**, continuez avec [c15 · Lifecycle](../03-events/02-lifecycle.md), puis la projection et l'échange de Data avant c09–c11. Après le retour à l' **extension 0.2.14**, continuez avec la section Source-auth 0.2.15 séparément libellée de c11, puis c12–c14 à 0.2.16. Le
[guide de liaison de données](https://gramlot.readthedocs.io/en/latest/docs/public/097-data-binding.html#gc-095-080)
fournit le contrat complet. N'installez pas d'anciens packages pour effectuer ces étapes.

**Données d'exemple:** `01-end_to_end_data.tytx` fournit le Bag initial en Python et JavaScript. Les valeurs par défaut d'interface initialisent l'état de l'interface utilisateur ; les liaisons gèrent les modifications ultérieures.

</details>
