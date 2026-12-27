# Données manquantes

Gardez une rupture dans une ligne ou connectez les observations de part et d'autre d'une lecture manquante.

## Essayez

Suivez la ligne de la seconde 3 à la seconde 6. Activez **Combler les lectures manquantes**. Un segment relie maintenant les deux points observés. Recherchez les marqueurs aux secondes 4 et 5. Les deux manquent toujours.

## Fonctionnement

Les lignes conservent leurs horodatages et contiennent des mesures nulles explicites. La case à cocher modifie `.styles.signal.spanGaps` via les options de série Bag. Le pontage change uniquement le dessin. Il n'ajoute aucune mesure aux lignes.
