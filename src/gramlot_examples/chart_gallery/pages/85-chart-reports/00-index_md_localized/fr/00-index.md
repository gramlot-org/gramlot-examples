# Graphiques · Rapports en direct

> **Ce que vous apprendrez** — Utilisez les rapports serveur existants avec le configurateur de graphique partagé. La configuration et les lignes affichées résident dans Data : les modifications atteignent les graphiques via des bindings ordinaires.

## Commencer ici

- **Ventes australiennes:** totaux annuels de la base de données, une grille et deux graphiques observant sa vue filtrée. Comparez les revenus, les clients distincts, les revenus par client et la variation annuelle.
- **Ventes au fil du temps:** instantanés quotidiens ou mensuels préparés par le serveur avec axes de lecture stables. La navigation temporelle sélectionne les instantanés ; elle n'agrège pas les enregistrements commerciaux dans le rendu.
- **États et banlieues:** cliquez sur un État, inspectez les limites des banlieues ABS, puis retournez en Australie. L'année, la mesure et la recherche dans la grille restent sélectionnées.
- **Lignes d'attributs / Lignes de valeurs:** le même contrat de rapport avec les deux représentations de lignes Bag, y compris les résultats vides et les demandes échouées.

## Moteurs et réactivité

ECharts fournit des vues 2D, 3D et géographiques ; Plotly fournit des vues 2D, 3D numérique et géographiques ; Vega supporte les barres, lignes et camemberts implémentés ; uPlot gère les signaux de lignes numériques/temporelles. Les moteurs se chargent lors de l'utilisation. Le configurateur propose des combinaisons supportées. La 3D nécessite WebGL.

Un graphique lit le Bag de lignes et son Bag de configuration. Modifier l'un ou l'autre met à jour la vue. Filtrer la grille change la vue partagée sans supprimer les lignes source. Les graphiques indépendants conservent une configuration indépendante sur ce même magasin.

## Prérequis du serveur

Les pages de ventes utilisent le fournisseur PostgreSQL/Asqueel en lecture seule existant, la géométrie de l'État australien et les fichiers de localité ABS SAL 2021. Ce sont les rapports de base de données d'origine, et non des fixtures de remplacement. Les deux fixtures de lignes explicitement nommées sont des exemples de qualification déterministes. Aucune application de facturation n'est incluse.

La section commune **Graphiques** présente les composants avec des leçons plus petites. Ces rapports en direct prolongent cette section avec les cas d'utilisation d'origine de bout en bout. Détachez Exemple, Explication et Code pour les inspecter côte à côte.
