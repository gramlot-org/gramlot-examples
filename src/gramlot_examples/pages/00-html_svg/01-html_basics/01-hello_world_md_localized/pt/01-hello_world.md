# Olá, Gramlot!

`Page` herda da página base do Gramlot. O host chama `main(root)` para construir seu Source: `root.h1(...)` adiciona um heading e `root.p(...)` adiciona um parágrafo. O navegador renderiza essas declarações como HTML.

Não há nenhum template HTML para manter sincronizado com o código Python. Adicione outro
`root.p(...)` e recarregue: uma chamada adiciona um parágrafo. O layout da galeria circundante e o tema são fornecidos fora do exemplo.

Em seguida, consulte [children e styles](03-lists.md). Capítulos posteriores introduzem Data, bindings e componentes Gramlot.
