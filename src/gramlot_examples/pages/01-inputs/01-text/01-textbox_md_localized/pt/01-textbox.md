# HTML e componentes

**Experimente:** edite qualquer um dos três nomes. Eles compartilham `customer` na Bag de Dados. Use qualquer um dos **Limpar nome** botão: ambas as declarações atualizam esse mesmo valor.

## Duas formas de declarar um controle

| Tag HTML | Componente Gramlot |
| --- | --- |
| `input(type="text", value="^customer")` | `textbox(value="^customer")` |
| `html_button("Clear", connect_onclick="this.SET('customer', '')")` | `button("Clear", action="this.SET('customer', '')")` |

Uma tag HTML expõe um elemento do navegador. Um componente adiciona uma interface Gramlot para comportamentos como validação, estado do campo ou opções de comando. Use o `html_`
prefixo quando o nome HTML selecionaria um componente, como com
`html_button` e `button`. `input` já nomeia a tag HTML.

Ambos são criados em Source. Ambos podem se vincular a Data. Nenhum código de aplicação lê o DOM para copiar valores entre controles.

## Rótulos e estilos são compartilhados

Abrir **Opções** e altere a posição do rótulo. A primeira entrada HTML e a primeira caixa de texto usam o mesmo `lbl` e `lbl_position` mecanismo: uma caixa de rótulo envolve o controle. Rótulos não são exclusivos de componentes.

Os atributos de estilo podem ser escritos separadamente: `width="100%"`, `padding="8px"`,
`color="..."`. `lbl_` atinge o rótulo, `box_` o invólucro, e `box_l_` / `box_c_`
os contêineres de rótulo/controle. Aqui `box_c_width="100%"` permite que o controle use seu espaço disponível.

Ativar **Atualizar enquanto digita** desativado, edite um nome e depois saia do campo. Os Dados mudam em `change` em vez de a cada tecla pressionada. **Somente leitura** para a digitação; não para atualizações de Data, portanto qualquer um dos botões Limpar ainda atualiza os campos.

## Leia o código

`main` compõe a comparação. `html_controls`, `components` e `options` construam uma parte cada. A segunda caixa de texto mantém o teste de vinculação de dois componentes original; a entrada HTML adiciona a comparação sem criar um segundo registro.

`01-textbox_data.tytx` fornece o cliente de exemplo. `default` inicializa apenas as opções de interface. Esta página apresenta componentes; as lições de validação e botão demonstram seu comportamento mais rico separadamente.
