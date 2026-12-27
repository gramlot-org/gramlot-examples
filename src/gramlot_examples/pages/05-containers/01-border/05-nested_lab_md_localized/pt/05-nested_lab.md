# Playground de regiões aninhadas

**Experimente isto:** Mova um controle de tamanho e depois arraste o divisor correspondente. Ambos atualizam a mesma dimensão; níveis aninhados mantêm seus próprios tamanhos.

Este é um pequeno espaço de trabalho do cliente com vários layouts dentro dele. É deliberadamente mais ocupado do que os primeiros exemplos: navegação, detalhes, um editor e saída precisam todos de espaço. Os controles deslizantes permitem ver qual contêiner possui qual área.

Se a página parecer complicada à primeira vista, comece com apenas um controle deslizante. Você não precisa entender todo o arranjo de uma vez.

## Experimente

Mova um controle deslizante de tamanho de região um pouco, depois de volta. Siga o limite que se move. Ele pertence ao espaço de trabalho externo ou a um layout dentro dele? Repita com um controle deslizante para um nível diferente.

Em seguida, arraste o mesmo separador. Seu controle deslizante se move imediatamente: ambos os controles atualizam o mesmo número. Abra o Inspector em Data para acompanhar `regions.outer.left` enquanto move o controle deslizante de largura de navegação ou seu separador. Experimente também uma região aninhada.

Agora digite um nome de cliente e uma anotação. Altere também uma data ou opção de entrega. Procure pelos lugares onde esses valores são repetidos. Eles são visualizações de Data compartilhada, não cópias separadas do cliente.

Mova os controles deslizantes novamente. As regiões ficam mais largas, mais estreitas, mais altas ou mais curtas enquanto suas edições permanecem. Feche uma gaveta, reorganize outra área e reabra-a. Ocultar um painel não descartou seu conteúdo.

Por fim, experimente os controles de design e raio de canto. Estes alteram a apresentação enquanto o mesmo espaço de trabalho do cliente permanece ativo.

## Como um número se torna um tamanho

O controle deslizante e a região usam um apontador simples para o mesmo número. Larguras e alturas numéricas de regiões são pixels; o borderContainer as converte em CSS internamente. Arrastar o divisor escreve de volta o número restrito através da data binding, portanto o controle deslizante segue imediatamente.

```python
sliders.horizontalSlider(value="^regions.outer.left", min=90, max=240, step=1, live=True)
nav = outer.borderContainer(region="left", width="^regions.outer.left",
                            splitter=True, minSize=90, maxSize=240)
```

Cada controle deslizante de tamanho usa `step=1`. Ele também corrige números recebidos através da data binding: uma medição de divisor fracionária tal como `176.73` torna-se `177` em Data, e depois o painel e o rótulo seguem esse mesmo valor. No Inspector, defina `regions.outer.left`
como `176.73` e observe-o se estabelecer em `177`. O controle deslizante escreve apenas quando correção é necessária; um número já na grade de passos não é escrito novamente.

Não há sufixo de formatação ou controlador de sincronização. `regions` é apenas o ramo Data escolhido por este exemplo; não é um parâmetro de container especial. Você pode encontrar todas as sete vinculações de tamanho compartilhado em **Code**.

Os containers aninhados ainda têm uma responsabilidade simples: cada um organiza seus filhos imediatos. O container externo não calcula as posições de cada campo dentro do editor.

## O que levar para sua própria página

Construa o layout externo primeiro, depois dê a uma região seu próprio container apenas quando precisar de áreas independentes. Conecte tamanhos a Data se usuários ou lógica de aplicação precisar controlá-los. Divisores ordinários são suficientes quando você quer apenas que as pessoas redimensionem arrastando.

**Dados de amostra:** `05-nested_lab_data.tytx` fornece o Bag inicial em Python e JavaScript. Os padrões da interface inicializam o estado da UI; as vinculações lidam com edições posteriores.
