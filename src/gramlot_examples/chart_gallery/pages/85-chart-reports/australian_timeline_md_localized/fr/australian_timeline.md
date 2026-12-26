# Ventes au fil du temps

> **Ce que vous apprenez** — Jouez les ventes quotidiennes ou mensuelles préparées par le serveur.

Choisissez les données quotidiennes ou mensuelles pour exécuter l'agrégation de base de données d'origine. Les lignes retournées incluent période, territoire, revenu, nombre de factures, unités et clients. Utilisez les contrôles temporels dans les paramètres du graphique pour lire les snapshots préparés.

Le revenu et les comptages peuvent utiliser des axes séparés. Les comptages de clients sont distincts au sein de chaque période et territoire et ne doivent pas être additionnés entre les périodes. `load_sales` délègue au fournisseur existant ; le graphique ne calcule pas ces totaux. La modification du grain préparé met à jour l'intervalle de temps du graphique.
