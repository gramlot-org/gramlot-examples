# Graphiques et temps

`chartPane` construit le graphique partagé et ses paramètres. `storepath` identifie les lignes originales Bag ; `configpath` identifie son Bag de configuration. Les deux vivent dans Data. Le TYTX adjacent fournit les ventes mensuelles préparées et la configuration initiale, donc la page ne contient que la déclaration du composant. Aucune base de données n'est requise.

Ouvrir **Paramètres du graphique** pour modifier le moteur, le type de graphique, la catégorie, les mesures sélectionnées, les couleurs et les axes. Seuls les types implémentés par ce moteur sont proposés. Les moteurs externes se chargent lorsqu'ils sont sélectionnés. La configuration et les lignes ne sont pas copiées dans une implémentation de graphique appartenant à l'application.

La catégorie initiale est Région et la mesure est Revenu. En animation temporelle, choisissez Mois et utilisez Lecture, Pause, Précédent, Suivant ou le curseur. Les lignes sont déjà préparées par mois : le graphique ne calcule pas les agrégats métier. Les axes conservent des plages stables pendant la lecture. Désactivé affiche la sélection complète.

Comparez ECharts, Plotly et Vega. Pour uPlot, choisissez Lignes et Classement comme catégorie : uPlot requiert un axe X numérique. Une configuration non supportée reste visible avec un message d'erreur explicatif ; elle n'est pas convertie silencieusement.

Le graphique conserve sa configuration lorsque le Bag Data change. Cet exemple enseigne la configuration des graphiques et la lecture temporelle ; la préparation des données géographiques et les requêtes de base de données appartiennent à leurs exemples d'hôte séparés.
