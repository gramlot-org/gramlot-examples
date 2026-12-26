# Ações atrasadas

**Experimente:** Clique em um botão atrasado várias vezes rapidamente e aguarde. Compare sua execução única agrupada com a ação imediata e a redefinição nativa do formulário.

Redefina um formulário HTML comum e compare a mesma ação Gramlot com e sem atraso. Vários cliques rápidos se tornam uma execução, com o tamanho do grupo exibido abaixo.

**Usos:** Ações/controladores de Source, Data e botão; adições da versão 0.2.19: `html_button` e botão `_delay`. Sem Web Components ou chamadas de endpoint. Lições anteriores mantêm seu escopo de lançamento original.

**Experimente:** edite o valor nativo e pressione redefinição nativa. Clique em Ação imediata duas vezes: Execuções aumenta duas vezes. Clique em Ação atrasada três vezes rapidamente: após 600 ms desde o último clique, Execuções aumenta uma vez e Cliques mostra 3. Um novo grupo recomeça de 1. O controlador atrasado faz o mesmo com um método nomeado. A confirmação atrasada abre uma pergunta após o grupo; Cancelar não executa a ação.

<details>
<summary>Mais detalhes</summary>

`html_button` renderiza um nativo `<button>` sem tipo implícito ou mecanismo de clique Gramlot. Aqui `type="reset"` deixa o navegador redefinir um campo não vinculado. Use `type="button"` para um botão simples que não deve enviar um formulário; eventos explícitos usam `connect_onclick`. `action`, `ask`, `fire` e `_delay` pertencem a `button`, não `html_button`.

Ambos os botões imediato e atrasado renderizam como `<button>`. O exemplo atrasado adiciona apenas `_delay=600`; a ação permanece a mesma. Cada clique reinicia o temporizador. O último evento fornece modificadores e a ação atrasada lê seus argumentos quando é executada. `_counter` é a contagem de grupos; um controlador aninhado a recebe como `button_counter`. Sem atraso, o contador existente conta a vida útil inteira do botão.

Um container pode fornecer `_delay`herdado; um zero explícito em um botão o torna imediato. O atraso do botão precede a ação, pergunta, disparo e o provedor aninhado. O próprio `_delay` do controlador atrasa separadamente seus gatilhos de Data/assinatura. Ouvintes de eventos nativos explícitos ainda são executados em cada clique. Remover o botão ou fechar sua página cancela trabalhos pendentes. A antiga proteção desabilitada de 200 ms para cliques imediatos não é introduzida.

**Exercício:** mude apenas `_delay` de 600 para 1200. **Resultado:** o último clique adia a mesma ação por 1,2 segundos; a ação e sua lógica de contagem não mudam.

**Dados de exemplo:** `03-plain_and_delayed_buttons_data.tytx` fornece o Bag inicial em Python e JavaScript. Os padrões da interface inicializam o estado da UI; vinculações lidam com edições posteriores.

</details>
