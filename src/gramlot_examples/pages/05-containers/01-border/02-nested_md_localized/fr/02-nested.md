# Bordures imbriquées et designs de mise en page

**Essayez ceci:** Redimensionnez une région externe, puis une région à l'intérieur de l'éditeur. Chaque borderContainer gère sa mise en page de manière indépendante.

Une application entière et l'un de ses éditeurs ont rarement besoin de la même mise en page. L'application peut avoir besoin de navigation et d'un en-tête ; l'éditeur peut avoir besoin de ses propres outils et résultats. Vous pouvez attribuer à chacun son propre **borderContainer**, en plaçant le conteneur de l'éditeur au centre du conteneur de l'application.

Pensez-y comme à des pièces à l'intérieur d'une maison : modifier l'arrangement d'une pièce ne nécessite pas de reconstruire la maison.

## Essayez

Trouvez les champs client et note et entrez quelque chose que vous reconnaîtrez. Modifiez maintenant **Design externe** de Headline à Sidebar. Regardez les coins : Headline donne à l'en-tête la largeur complète, tandis que Sidebar laisse la région latérale s'étendre sur la hauteur. Votre texte reste dans l'éditeur.

Ensuite, faites glisser le séparateur au-dessus de la zone de résultats interne. Seule cette mise en page interne change. L'en-tête externe et la navigation appartiennent toujours au conteneur externe.

Fermer **Latéral** en utilisant sa petite poignée, puis ouvrez-la à nouveau. Ce tiroir particulier a une largeur fixe : vous pouvez l'ouvrir et le fermer, mais ce n'est pas un séparateur redimensionnable. Un tiroir et un séparateur sont deux choix indépendants.

## Comment les éléments s'assemblent

Chaque conteneur arrange ses enfants directs. Un enfant peut être un contentPane ordinaire contenant des champs, ou un autre borderContainer contenant plus de régions. Le conteneur interne n'a besoin de connaître que ses propres enfants.

Le sélecteur de design écrit une valeur Data partagée. Le conteneur externe lit cette valeur via une **liaison**, une connexion qui met à jour un attribut quand sa Data change. Modifier le design réarrange l'écran existant ; cela ne crée pas un nouveau formulaire client.

## Quand c'est utile

Utilisez l'imbrication quand une section a besoin de ses propres règles de mise en page. Évitez d'ajouter un autre conteneur juste pour ajouter de l'espace : le remplissage est suffisant pour cela. La leçon suivante combine les mises en page imbriquées avec les coins arrondis et les popups.

**Données d'exemple:** `02-nested_data.tytx` fournit le Bag initial en Python et JavaScript. Les valeurs par défaut de l'interface initialisent l'état de l'interface utilisateur ; les liaisons gèrent les modifications ultérieures.
