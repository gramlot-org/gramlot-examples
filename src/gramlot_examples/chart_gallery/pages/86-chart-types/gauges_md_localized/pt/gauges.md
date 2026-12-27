# Medidores

Mostre um valor em um mostrador de agulha, um anel de progresso ou um arco semicircular.

## Experimente

Mover **Valor**. Os três medidores no topo o acompanham. Defina **Valor** acima de **Máx** ou abaixo de **Mín**: o mostrador para no final, mas o texto ainda mostra o valor real. Altere **Mín** e **Máx** para redimensionar o mostrador.

Editar **Limiares**. Cada par `value:color` inicia uma cor naquele valor e se aplica acima. Abaixo do primeiro valor, o medidor usa o destaque do tema. Uma cor é um nome ou um código hexadecimal, pois as vírgulas separam os pares. Escreva `0:#67c23a,65:#e6a23c,85:#c23531` para um verde inicial.

Editar **Máscara**. `{}` representa o valor: `{} %`, `{} of 100`, `CPU {}`.

Escolha **Apresentação**. Define a apresentação do medidor inferior. Os três medidores no topo fixam a deles: `needle`, `ring` e `arc`.

O medidor inferior lê `^.cpu?percent`: o valor é o atributo `percent` do nó Data `.cpu`e seu controle deslizante escreve esse atributo.

## Leia as declarações

- `gauge('^.value', ...)` toma o valor do nó como seu primeiro argumento, como `span`. O medidor nunca escreve Data.
- `min`, `max`, `mask`, `thresholds`, `presentation` e `caption` aceitam `^` bindings. Uma alteração redesenha o medidor.
- `^.cpu?percent` aponta para um atributo de um nó Data. `gauges_data.tytx` define seu valor inicial como 38.
- Data vazia mostra um aviso informativo, Sem valor, com Mais informações; nunca zero.
- Cores, fundo e texto seguem o tema claro ou escuro.

## O que isto ensina

Um valor não precisa de linhas nem de armazenamento. O elemento lê a mesma sintaxe de ponteiro que qualquer outro nó e mantém suas configurações em Data, para que um controlador ou formulário possa alterá-las.
