# Lignes d'attributs

> **Ce que vous apprenez** — Vérifiez les graphiques partagés sur les enregistrements stockés dans les attributs de nœud.

Le rapport partagé utilise `rowMode="attributes"`: les champs de chaque enregistrement sont des attributs de nœud. Son fournisseur déterministe exerce le rechargement, les mesures modifiées, un résultat vide et une erreur tout en préservant les dernières données réussies. Comparez les lignes Value pour voir le même comportement avec une représentation Bag différente. Le rapport et le fournisseur de fixture sont partagés dans `gramlot_examples/base/chart_report.py`.
