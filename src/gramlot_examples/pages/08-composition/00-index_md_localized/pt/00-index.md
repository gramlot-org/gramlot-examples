# Composição e reutilização

As páginas Python são código Python comum. Métodos, funções, importações e loops permitem criar uma interface útil a partir de blocos pequenos e legíveis. As páginas JavaScript usam o mesmo modelo de composição com funções e importações de módulos. Abra **Grouplets** para explorar grupos reutilizáveis de widgets.

Comece com **Color Maker: um bloco, três contextos**. Ele constrói um editor RGB três vezes, para fundo, texto e sombra. Cada instância recebe um
`datapath`diferente; o bloco em si conhece apenas caminhos relativos como `^.red` e `.rgb`.

## O que torna um bloco reutilizável?

- Passe o nó Source pai para a função: ele determina onde o bloco reside.
- Associe valores locais com caminhos relativos: o pai determina qual Data ele usa.
- Passe diferenças visíveis como argumentos, como um título e valores iniciais.
- Evite IDs DOM fixos e caminhos Data absolutos dentro do bloco.

Caminhos de dados diferentes fornecem valores independentes. O mesmo caminho de dados compartilha intencionalmente valores. Nenhum cria um novo tipo de widget ou requer registro de uma coleção. Uma coleção é necessária quando você contribui com novos componentes de tempo de execução, não simplesmente para reutilizar uma função que cria nós Source existentes.

## Mova um método para um módulo

Extraia `color_rgb(self, pane, title, rgb)` do Color Maker para
`mywidgets.py`, remova `self`e mantenha seu corpo inalterado. Depois use Python comum:

```python
from gramlot import Page as BasePage
from mywidgets import color_rgb

class Page(BasePage):
    def main(self, root):
        for name in ("first", "second", "third"):
            color_rgb(root.section(datapath=name), name, (128, 128, 128))
```

`mywidgets` deve ser importável no ambiente do servidor Python, como qualquer outro módulo Python. Este é código do projeto, não um módulo fornecido por Gramlot. O ambiente inclui a `inputs` coleção usada por este auxiliar; a página não repete essa declaração. Se você reutilizar também a aparência do Color Maker, inclua seu CSS nos recursos da página.

Em JavaScript, exporte o equivalente `colorRgb(pane, title, rgb)` função de um módulo e importe-a no módulo Page. Mantenha suas dependências de coleção e CSS explícitas também. Nenhuma classe Logic personalizada do navegador é necessária: controles deslizantes existentes, associações, uma dataFormula e a breve ação do botão Random fornecem seu comportamento.

No Color Maker, a paleta flutuante possui seleção e sua única ação Random. O auxiliar RGB extraído não precisa de nenhum dos dois: ainda recebe apenas seu pai, título e canais iniciais. A página completa também carrega `layout` para `floatingPane`.

## Anime o mesmo modelo reativo

**Crivo de Eratóstenes** adiciona tempo ao modelo: um cronômetro do controlador chama uma etapa do algoritmo, essa etapa atualiza Data e as vinculações alteram a grade. Manual Step e reprodução temporizada chamam o mesmo método. Start, Pause e Reset tornam essa separação visível; a lição explica o intervalo do cronômetro e seu ciclo de vida.
