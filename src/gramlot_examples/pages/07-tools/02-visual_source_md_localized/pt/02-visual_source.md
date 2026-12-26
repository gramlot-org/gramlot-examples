# Editor visual

## Experimente

Abrir **Exemplos → Ferramentas → Editor visual**. Esta é uma ferramenta de página inteira.

1. Abrir **Catálogo**, selecione **Gramlot**, procure por `tabContainer`e arraste-o para `pageRoot` em Source.
   A barra de ferramentas pesquisa uma raiz por vez. Selecione **HTML** ou **SVG** para reutilizar a
   consulta lá. Para desenhar um círculo, arraste `svg` para `pageRoot` e `circle` para aquele nó SVG.
2. Solte `formlet` no novo contêiner. Digite o título da aba necessária e escolha **Inserir**.
3. Selecione o formulário. Em **Propriedades → Contêiner**, altere seu título ou pageName.
   Outras abas de propriedades cobrem estilos, comportamento e validação. As alterações atualizam Source.
4. Adicione um campo de texto. Clique nele na visualização para selecioná-lo e digite normalmente;
   botões de comando e links selecionam sem executar suas ações.
5. Desconecte uma região da barra lateral usando seu ícone; feche seu flutuante para encaixá-lo novamente.
   Source, Data, bindings e instâncias de entrada permanecem iguais.
6. Baixe ou Copie Source, escolha Novo e, em seguida, Abra o salvo `.grmlt`.
   Arquivos inválidos deixam o design atual intacto.

A árvore Source inspeciona pageRoot; a árvore Data inspeciona o Data real da página, excluindo `__editor` reservado. Ambas têm a pesquisa nativa da árvore. Um `data_root` / `dataRoot` não vazio escopa o editor para um Data Bag específico.

## Leia o código

Python e JavaScript cada um compõem `VisualEditor` em um método principal e expõem
`SourceImport` através do contrato de upload compartilhado. O ambiente fornece as coleções. O comportamento reutilizável é `VisualEditorLogic`não duplicado no código da página. Metadados do widget e do pai fornecem os formulários de propriedades. Apenas parâmetros de inserção obrigatórios solicitam antes da criação; parâmetros opcionais permanecem editáveis depois.

Baixar e Copiar Source contêm o mesmo `.grmlt` documento: o bloco Source pageRoot, depois o bloco Data da página quando o Data não está vazio. Eles excluem estado da UI, coleções, Logic nomeado e `__editor`. Novo limpa o documento editado e seu Data mantendo os controles do editor. Abrir aceita um `.grmlt` arquivo de até 5 MiB e substitui o Source e o Data da página. Abra apenas Source confiável porque seu comportamento pode executar.

## Código e chat opcionais

Um host pode configurar um documento Python ou JavaScript e anexar o painel Code. As alterações permanecem como rascunho até uma gravação explícita. Verificações de revisão e sintaxe protegem contra a sobrescrita de um arquivo alterado. A visualização executa o Page.main gravado; não instala endpoints de destino nem Lógica complementar. A galeria comum não possui arquivo configurado e não ativa Edição Remota.

O iniciador de chat Python opcional compõe o mesmo editor com ChatPane. A configuração do provedor é fornecida separadamente; o chat edita o rascunho, nunca grava implicitamente.

## Limites

Mover um ramo Source reconstrói esse controle movido; desanexar um painel apenas move seu DOM. A raiz não pode se mover, ciclos e destinos incompatíveis são rejeitados. Nós com suporte do Resolver não podem ser movidos. Desfazer/refazer e reordenação de irmãos não estão implementados. Editores de propriedades escalares/enum não abrangem todos os tipos de objeto/callback. Valores sem suporte são retidos, não convertidos silenciosamente. Atributos HTML sem metadados expõem estilos comuns e conteúdo textual; esta não é uma IDE HTML completa.

O dimensionamento automático de região inferior do WebKit permanece como um defeito de layout conhecido. Uploads de Worker de origem de arquivo também retêm a limitação documentada de leitura de arquivo do WebKit. Exportação de arquivo Chromium e WebKit via HTTP usam o carregador compartilhado sem fallback.
