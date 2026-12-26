# Calcular uma estimativa de quarto

**Experimente isto:** Altere quarto, hóspedes e noites. Acompanhe a tarifa, subtotal, desconto, total e depósito; Preparar resumo captura um instantâneo quando clicado.

Escolha Classic ou Superior, 1–4 hóspedes e 1–30 noites. Dois hóspedes estão inclusos; cada hóspede adicional custa €25 por noite. As tarifas ilustrativas são €90 e €140.

Sete declarações explícitas de dataFormula formam a cadeia:

1. A escolha do quarto determina a tarifa base do quarto.
2. Os hóspedes determinam o suplemento de hóspede adicional.
3. Tarifa + suplemento oferece o preço noturno.
4. Preço noturno × noites oferece o subtotal da estadia.
5. Sete ou mais noites ganham 10% do subtotal como desconto.
6. Subtotal − desconto oferece o total.
7. 30% do total, arredondado para euros inteiros, oferece o depósito.

Para Superior, três hóspedes e sete noites, o preço noturno é €165, subtotal €1.155, desconto €115,50, total €1.039,50 e depósito €312. Seis noites removem o desconto: total €990 e depósito €297.

Regras obrigatórias, mínimas e máximas mantêm rascunhos rejeitados fora dos Dados aceitos. Experimente cinco hóspedes ou 31 noites: o rascunho permanece visível e o cálculo retém os valores aceitos anteriores. Corrija o campo para retomar as atualizações.

Preparar resumo lê o total atual com `=.total` e armazena um instantâneo. As entradas de fórmula usam `^` e reagem a mudanças; o resumo muda apenas ao clicar. Este exemplo não reserva quartos nem processa pagamentos.

A Página Python mantém os campos, a cadeia de cálculo e a ação de instantâneo juntos. A configuração de host CSS pareada e habilitada para coleção são separadas. Expressões curtas do navegador são visíveis nas declarações do Python.

Experimente três edições independentes, começando com Classic / dois hóspedes / três noites:

- Hóspedes `validate_max=4` → `6`: cinco hóspedes produzem total €495 e depósito €149.
- Desconto `nights >= 7` → `nights >= 5`: cinco noites produzem total €405 e depósito €122.
- Suplemento `* 25` → `* 15`: três hóspedes produzem total €315 e depósito €95.

As cópias para download alteram uma regra cada; o texto explicativo é atualizado também onde repete essa regra. Restaure a linha de base antes de cada edição independente.

A qualificação de navegador Python em Chromium e WebKit abrange seleção, todos os sete resultados, a fronteira de sete/seis noites, rascunhos inválidos/vazios, correção, instantâneos de clique, as três cópias editadas e estouro móvel. JavaScript é testado separadamente em montagem/fumaça; não é um substituto para as verificações de navegador Python.

## Inspecionar, editar Python, recarregar

Abra o inspetor de galeria, selecione Data → estimate, e acompanhe subtotal, desconto, total e depósito ao alterar as noites. Para Classic / dois hóspedes / cinco noites, a regra original fornece 450 / 0 / 450 / 135. Alterar `nights >= 7` para `nights >= 5` em Python, salve, deixe o servidor de desenvolvimento recarregar, então recarregue a página e insira cinco noites novamente. Os novos resultados são 450 / 45 / 405 / 122. O inspetor segue Data; ele não executa uma fórmula editada em Source em tempo real. O contrato de ativação existente não é alterado.

**Dados de amostra:** `02-room_estimate_data.tytx` fornece o Bag inicial em Python e JavaScript. Os padrões de interface inicializam o estado da IU; as ligações de dados tratam edições posteriores.
