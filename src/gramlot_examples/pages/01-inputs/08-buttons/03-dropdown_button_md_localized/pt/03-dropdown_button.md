# Botões suspensos e menus de comando

**Experimente:** Abra Exportar e escolha CSV. Repita com Shift pressionado: o comando também se torna a ação principal. O item indisponível não pode ser executado.

A superfície principal executa; a seta abre o menu. Selecione um comando com Shift para executá-lo e torná-lo o padrão.

**Usos:** componentes de comando integrados, Source, Data e o mecanismo de ação compartilhado. Sem endpoints ou banco de dados.

<details>
<summary>Mais detalhes</summary>

`dropDownButton` é um comando dividido: a superfície principal nunca abre seu menu. A seta o abre; teclas de seta, Home/End e Escape navegam ou o fecham. A seleção normal apenas executa; Shift+seleção executa e altera a ação/legenda padrão. `persist=True` requer um id estável e salva o código do item para esta URL de página no armazenamento do navegador. Nada executável é armazenado. No toque, a seleção ordinária executa; definir um padrão atualmente requer Shift. Este é um menu plano local, sem menus aninhados ou barras de botões.

**Dados de exemplo:** `03-dropdown_button_data.tytx` fornece a Bag inicial em Python e JavaScript. Os padrões de interface inicializam o estado da UI; as vinculações lidam com edições posteriores.

</details>
