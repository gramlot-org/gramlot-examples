# Bonjour, Gramlot !

`Page` hérite de la page de base de Gramlot. L'hôte appelle `main(root)` pour construire sa Source : `root.h1(...)` ajoute un titre et `root.p(...)` ajoute un paragraphe. Le navigateur restitue ces déclarations en HTML.

Il n'y a pas de modèle HTML à maintenir en synchronisation avec le code Python. Ajoutez un autre
`root.p(...)` et rechargez : un appel ajoute un paragraphe. La mise en page de la galerie environnante et le thème sont fournis en dehors de l'exemple.

Ensuite, consultez [enfants et styles](03-lists.md). Les chapitres suivants présentent Data, les liaisons et les composants Gramlot.
