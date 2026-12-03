# Validação da prévia · MVT-001

## Implementação

Página mobile-first com os 12 blocos do briefing V2, seis páginas demonstrativas, cinco núcleos editoriais, três bônus, comparação entre formas de estudar, dois planos e FAQ nativo. O preço inicial aparece com a prova visual na primeira experiência. O Plano Completo vem primeiro no mobile. No desktop, o Essencial fica à esquerda e o Completo recebe destaque à direita. Verde, dourado e pergaminho retomam os PDFs oficiais. Georgia e a pilha de fontes do sistema mantêm a página independente de fontes externas.

Na referência concorrente, a leitura pública confirmou barra comercial, preço inicial próximo ao demonstrativo, carrossel cedo, blocos de benefícios, sobreposição de CTAs de seção, bônus, planos e FAQ. Foram aplicados princípios de exposição antecipada e progressão comercial à oferta própria. A análise usou a estrutura pública extraída da página, sem medir desempenho, inferir conversão ou auditar o comportamento visual do concorrente por viewport. [Referência competitiva](https://atlas-das-escrituras-premium.metodogo.com/p/LCYT7V75GCZUBEZ9/)

## Resultados

| Passo | Estado | Evidência |
| --- | --- | --- |
| Comercial | Parcialmente testado | Copy, 12 blocos, preços, bônus e composição confrontados com o briefing V2. Conferidos 89, 108, 7, 7 e 10 páginas nos PDFs oficiais, índice com links e exemplo de Jacó na página real do método. Checkout e entrega reais pendentes. |
| Visual | Testado | Capturas de página e primeira dobra a 390, 768 e 1440 px. Conferidas hierarquia, legibilidade, ordem dos planos, proporção e mockups. Corrigido overflow ligado ao conteúdo intrínseco do carrossel a 320 px. |
| Funcional | Parcialmente testado | CTA do hero para #planos, ordem dos cards, estado indisponível dos checkouts, FAQ por teclado, botão do carrossel, tecla End, abertura da amostra ampliada e movimento reduzido em 10 larguras. O gesto de arrastar utiliza scroll nativo e ainda requer validação manual em aparelho real. |
| Técnico | Parcialmente testado | Build estático e sintaxe JavaScript validados. Chrome em 320, 360, 375, 390, 414, 430, 768, 1024, 1440 e 1920 px sem overflow, erros de console ou requisições não previstas nos fluxos ensaiados. Sem dependências de execução externas. Leitor de tela, outros motores e rede móvel real ainda pendentes. |
| Tracking | Não aplicável à prévia | Nenhuma tag de tracking, evento comercial ou compra de teste. |

Os artefatos de QA ficam em `qa-local/`. LCP local observado entre **112 e 1.104 ms** nas nove larguras com amostra. A largura de 320 px não retornou amostra válida. CLS local observado de **0** nas dez larguras. Ambiente Chrome com respostas interceptadas, sem latência real ou throttling. INP e Lighthouse não foram medidos.

## Score interno da prévia

| Dimensão | Pontuação | Evidência e desconto |
| --- | ---: | --- |
| Primeira dobra | 14/15 | Promessa, preço, produto e CTA legíveis em 390 e 1440 px. CTA principal aparece abaixo da capa em telas mais baixas. |
| Copy e identificação | 14/15 | Copy V2 e abrangência cristã aplicadas. Continuidade com anúncios ainda indisponível para teste. |
| Estrutura MVT | 15/15 | Doze blocos na sequência aprovada. |
| Marketing de vantagem | 8/10 | Comparativo e mecanismo com o exemplo real. O comparativo usa composição textual editorial. |
| Tangibilização | 14/15 | Cinco núcleos e três bônus baseados em capas e páginas V4. Ampliação abre o arquivo demonstrativo isolado. |
| Oferta e planos | 7/10 | Preço, composição e ordem responsiva conferidos. Compra pendente. |
| Redução de objeções | 8/10 | Oito perguntas aprovadas e fluxo de acesso. Suporte e reembolso pendentes. |
| Mobile e fricções | 9/10 | Dez larguras testadas, navegação por teclado e redução de movimento. Aparelho real pendente. |

**89/100 para a prévia local.** A pontuação registra qualidade interna observada. A passagem de prévia para operação comercial fica condicionada à validação dos dois checkouts, da entrega e das informações legais.
