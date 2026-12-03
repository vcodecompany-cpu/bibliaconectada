# Bíblia Conectada

Página estática da oferta MVT-001. Identificador operacional LT-44bcff48c636432cb9c070d9b185b2a9. A copy da página segue o Master Briefing de Execução V2.0.

## Prévia e build

Execute `node build.mjs` na raiz deste projeto. A saída fica em `qa-local/site/` e contém somente os arquivos públicos da página. Também é possível abrir `index.html` diretamente para revisar a prévia. Para reproduzir a validação automatizada, use o Node, o Playwright e o Chrome disponíveis no ambiente.

```text
node --check page.js
node --check checkout-config.js
node build.mjs
node qa.mjs CAMINHO_PLAYWRIGHT CAMINHO_CHROME_EXE
```

Os resultados e as capturas dos viewports de 390, 768 e 1440 px ficam em `qa-local/`, fora do versionamento. As requisições do teste são respondidas localmente pelo Playwright.

## Configuração comercial

`checkout-config.js` centraliza os destinos oficiais. Na prévia os campos estão vazios e os dois CTAs dos planos ficam indisponíveis. Com os dois destinos HTTPS distintos configurados, os CTAs são habilitados individualmente. As UTMs permitidas preservam parâmetros já definidos no destino.

A liberação comercial depende dos dois links de checkout, da validação do recebimento dos PDFs, da identificação do vendedor, canal de suporte, termos, privacidade e informações de compra e reembolso. A indexação permanece bloqueada na prévia. A URL canônica e a imagem social absoluta dependem do domínio aprovado. Os códigos de tracking entram mediante autorização, quando fornecidos.

## Fontes dos assets públicos

Os WebPs derivam dos renders do Product Studio V4. As composições são montadas em CSS. A listagem indica as páginas de origem, na numeração dos PDFs.

| Arquivo WebP | Origem |
| --- | --- |
| `essencial` | Essencial, p. 1 |
| `mockup-essencial-540`, `mockup-essencial-900`, `mockup-essencial-1200` | Composição transparente com capa e páginas 5 e 13 do Essencial |
| `completo` | Completo, p. 1 |
| `metodo`, `metodo-480` | Completo, p. 3, comum aos dois planos |
| `cronologia` | Completo, p. 5, comum aos dois planos |
| `genesis` | Completo, p. 13 |
| `conexoes` | Completo, p. 86 |
| `personagens` | Completo, p. 90 |
| `geografia` | Completo, p. 104 |
| `leitura` | Plano de Leitura Bíblica, p. 1 |
| `dicionario` | Dicionário Bíblico Simplificado, p. 1 |
| `desafio` | Desafio do Conhecimento Bíblico, p. 1 |

Consulte [o relatório de validação](RELATORIO-QA.md) para critérios, resultados e limites desta versão.

A [auditoria MVT-002](AUDITORIA-MVT-002.md) documenta a revisão anterior e suas capturas comparativas. Na revisão pontual da primeira dobra, o mockup recebido orientou a composição e foi reconstruído com os renders oficiais para preservar as páginas sem aplicar o fundo e os efeitos da referência. O código em `page.js` aceita uma data de término com horário. A frase “oferta válida somente hoje” aparece exclusivamente no dia configurado, no horário de Brasília.
