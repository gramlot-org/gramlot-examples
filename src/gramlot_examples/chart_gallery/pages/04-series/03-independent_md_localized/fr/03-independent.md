# Série indépendante

Comparez deux instruments qui rapportent leurs mesures à des moments différents.

## Essayer

Le pic de référence est à la seconde 4. La sonde atteint son maximum à la seconde 6. Choisissez **Horloge de référence** pour aligner les deux pics par ligne, puis revenez à **Horloge de sonde** pour récupérer leur synchronisation réelle.

## Fonctionnement

La référence utilise `captionField="second"`. La liaison dans `.options.xFields.probe` sélectionne la colonne X pour la sonde uniquement. Ses valeurs Y ne changent jamais. Les deux colonnes contiennent des secondes strictement croissantes. Traiter le numéro de ligne comme un horodatage partagé masquerait le délai.
