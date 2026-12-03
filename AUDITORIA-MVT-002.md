# Missão 002 · Auditoria e otimização MVT

## Auditoria anterior à edição

A V1 publicada foi aberta em navegador e inspecionada a 390 × 844 e 1440 × 980 px. A revisão cobriu barra, Hero, demonstrativo, benefícios, comparação, incentivo, persona, produto, bônus, planos, acesso, FAQ e rodapé. A concorrente foi aberta nos mesmos pontos de quebra, com inspeção de sequência, elementos visíveis e dimensões. [Página oficial](https://projetobconect.vercel.app/) · [Referência concorrente](https://atlas-das-escrituras-premium.metodogo.com/p/LCYT7V75GCZUBEZ9/)

| Gravidade | Observação na V1 | Decisão na V2 |
| --- | --- | --- |
| Crítica para venda | Os dois botões de compra estavam inativos na página pública. | Preservar a configuração existente. A compra depende dos dois destinos oficiais. |
| Alta | Capa renderizada com aproximadamente 160 px no mobile e 267 px no desktop, com uma única página de apoio. | Composição em pergaminho com capa, páginas abertas e tablet. O Hero usa somente páginas do Essencial. |
| Alta | Na ordem mobile, o visitante encontrava o método e o exemplo antes de chegar à primeira amostra. | Galeria ampliada logo após o Hero, começando pela linha do tempo e seguida do exemplo integrado do método. |
| Média | O mecanismo e o comparativo comunicavam relações principalmente com texto. | Trilha numerada de Jacó até Êxodo e diagramas de fragmentação versus conexão. Os parágrafos continuam disponíveis para leitura assistiva. |
| Média | Miniaturas pequenas nos núcleos e nos bônus. O preço dos planos aparecia depois das listas. | Painel do guia com quatro exemplos, páginas maiores, capas de bônus em destaque e preços próximos aos títulos dos planos. |
| Baixa | Repetição de argumentos e muito espaço entre informação e amostra. | Benefícios mais curtos, retirada do mockup repetido na persona e ajustes de ritmo e contraste. |
| Média, pendência operacional | FAQ e rodapé sem suporte, condições de compra e reembolso confirmadas. | Manter FAQ, acesso e caráter educacional com a informação conhecida. Tratamento de risco condicionado à confirmação dos termos aplicáveis. |

### Leitura da referência

A concorrente ocupa espaço cedo com o carrossel, preço de entrada e CTA, repete a ação após benefícios e persona, e usa os bônus e a diferença entre planos para ancoragem. As imagens iniciais observadas tinham cerca de 261 px a 390 e 420 px a 1440. Urgência, depoimentos, garantia e pop-up são elementos da página concorrente. A V2 usa demonstração antecipada, CTAs de navegação e diferença aritmética de R$ 10 com os próprios ativos, sem transportar esses elementos da concorrente.

A hipótese comercial é que exemplos maiores ajudam a compreender o formato e o mecanismo antes de avaliar os planos. A hipótese de que isso reduz desistências ou melhora conversão depende de dados reais.

## Implementação e origem

- **Comunicação.** Promessa integral, mecanismo, persona, benefícios, planos, valores e três bônus preservados. A barra exibe o preço verdadeiro. A opção de prazo em `page.js` permanece desativada até confirmar lançamento e data. A faixa intermediária incentiva começar os estudos.
- **Estrutura.** Os 12 blocos MVT permanecem. O demonstrativo abre com a galeria, o comparativo vem antes do convite e a oferta mantém o Completo primeiro no mobile. Os preços e a escala dos dois pacotes aparecem no início dos cards.
- **Visual.** Nova composição do Hero, segundo mockup com quatro páginas abertas, trilha do método, núcleos com planos identificados, bônus em perspectiva e mockups de plano com as capas reais.
- **Assets novos.** Três derivados WebP de 420 × 594 px somam 58.908 bytes. `hero-cronologia.webp`, `hero-genesis.webp` e `hero-mapa.webp` derivam das páginas 5, 13 e 86 do Essencial V4. O restante reutiliza capas e páginas oficiais já versionadas. A página de Geografia do painel do produto está identificada como exclusiva do Completo.
- **Fricção de compra.** O código de checkout existente foi preservado byte a byte. Os CTAs que antecedem a oferta levam a `#planos`. Não há alteração de tracking.

## Verificação final

- **Build e integridade.** Saída estática com 21 arquivos e 865.173 bytes. Nenhum PDF completo ou ZIP comercial incluído.
- **Responsividade.** Chrome a 320, 360, 375, 390, 414, 430, 768, 1024, 1440 e 1920 px. Sem overflow horizontal e sem erros de console nos fluxos ensaiados. A 390 px, a composição mede 329 px, 94% dos 350 px úteis. O CTA começa em 662 px, ante 718 px medidos na V1 publicada. A 1440 px, a composição mede 577 px e o CTA começa em 687 px, ante 755 px na V1.
- **Interação.** Testes do CTA, âncora, ordem dos planos, teclado no carrossel, ampliação, FAQ e movimento reduzido. Cenário isolado com destinos sintéticos confirma CTAs distintos, preservação de UTMs existentes, exclusão de parâmetro arbitrário e apresentação do prazo quando configurado. Sem transação. Scroll por toque é nativo e a validação em aparelho real continua pendente.
- **Performance local.** CLS 0 em dez larguras. LCP de 144 a 1.228 ms nas nove larguras com amostra, em Chrome local com respostas interceptadas. Sem amostra a 320 px. INP, Lighthouse, comportamento em rede móvel real e taxas comerciais não foram medidos.
- **Capturas.** Baseline local equivalente à V1 publicada em `qa-local/antes/`. V2 em `qa-local/hero-*.png` e `qa-local/pagina-*.png`, com tamanhos de 390, 768 e 1440 px. As capturas são locais e permanecem fora do Git.

## Score comparativo da auditoria 002

| Dimensão | V1 | V2 | Observação |
| --- | ---: | ---: | --- |
| Primeira dobra | 11/15 | 14/15 | Composição ampliada e CTA antecipado nos viewports medidos. |
| Copy e identificação | 13/15 | 14/15 | Subheadline mais concreta. Sem teste com campanha ativa. |
| Estrutura MVT | 13/15 | 15/15 | Demonstração imediatamente após o Hero e sequência preservada. |
| Marketing de vantagem | 7/10 | 9/10 | Exemplo real em trilha e comparativo visual. |
| Tangibilização | 11/15 | 14/15 | Páginas maiores, composições diferenciadas e autoria rastreável. |
| Oferta e planos | 7/10 | 8/10 | Preço antecipado e ancoragem clara. Checkouts ausentes. |
| Objeções | 8/10 | 8/10 | FAQ e acesso preservados. Condições operacionais pendentes. |
| Mobile e fricções | 8/10 | 9/10 | Testes em dez larguras. Aparelho real pendente. |
| **Total** | **78/100** | **91/100** | Mesma régua desta auditoria nas duas versões. |

O score anterior de 89/100 foi o da verificação da prévia local da Missão 001, com outra avaliação visual. O score deste relatório compara as versões pela régua da Missão 002. A liberação de compra exige os links de checkout, entrega e condições operacionais confirmadas.
