# Comparer les thèmes de bureau et tactiles

**Essayez ceci:** Comparez les aperçus de thème, ouvrez un menu et modifiez un champ. Ouvrez une boîte de dialogue et des fenêtres flottantes pour comparer la modalité tout en conservant les mêmes contrôles.

Choisissez un **Thème**, une **Apparence** et l' **Espacement** dans Paramètres de galerie. La page utilise les mêmes contrôles pour chaque choix. Un écran de téléphone, avec un côté court inférieur à 600px, commence avec l'apparence Tonal.

Avec un pointeur grossier, les champs et les cibles de commande grandissent à 44px et le texte modifiable utilise la grande taille de corps. Les modes clair et sombre sont indépendants de l'espacement. D'autres palettes de couleurs modifient les couleurs et conservent l'espacement.

Le cadre contient une barre d'outils, un menu Document hiérarchique et des champs liés. La boîte de dialogue bloque l'interaction avec l'arrière-plan; la fenêtre flottante ne le fait pas. Tous deux partagent le même brouillon via les liaisons de données. « Enregistrer le brouillon » met à jour uniquement l'état local; il n'envoie pas de données à un serveur. Les options d'export démontrent un sous-menu et un élément désactivé, pas un export de fichier réel.

Redimensionnez, agrandissez ou fermez les fenêtres, modifiez le thème de galerie et revenez : le titre du document doit rester. Aucune construction DOM personnalisée n'est utilisée.
