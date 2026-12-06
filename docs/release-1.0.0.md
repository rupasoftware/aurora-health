# Relatório de preparação do Aurora Health 1.0.0

## Status ao interromper

**Release 1.0.0 sem aprova??o.** A execu??o foi interrompida a pedido, antes do encerramento das auditorias e dos workflows locais.

O Lighthouse gravou 60/80 medi??es v?lidas da refer?ncia e 26/88 da rodada ap?s otimiza??es. J? havia 17 medi??es abaixo de 95 na rodada ap?s otimiza??es. Essa rodada precede a ?ltima altera??o, que passou a carregar o CSS de layout de forma s?ncrona. A pontua??o da ?ltima altera??o, a cobertura completa do Unlighthouse e os jobs restantes do act seguem pendentes.

A rodada de E2E anterior ? ?ltima altera??o de CSS passou com 24 cen?rios. O build SSG com origem de teste gerou 40 p?ginas p?blicas e a p?gina 404. A inspe??o do HTML, os testes unit?rios e de integra??o, o ESLint e o or?amento de JS/CSS passaram nas rodadas conclu?das. O npm audit retornou zero vulnerabilidades nas verifica??es conclu?das.

O Emailens registrou 97/100 no contato por e-mail, 100/100 no contato por telefone e 100/100 na confirma??o, considerando o pior dos 21 clientes. O job Email Compatibility passou no act. O CodeQL e a verifica??o dos jobs checks, container e lighthouse ficaram sem conclus?o registrada. O act em cont?iner Linux n?o reproduz a matriz Windows.

## Entrega

- Versão atualizada em `package.json` e `package-lock.json`. O changelog usa o histórico real e identifica a versão como preparada para publicação.
- O Vite SSG renderiza 40 rotas públicas e uma página de erro. Os perfis de médicos, serviços e artigos vêm dos catálogos. O Node permanece necessário para a API de contato.
- Unhead gera título, descrição, diretiva de indexação, canonical, Open Graph, Twitter Cards e JSON-LD. O JSON-LD descreve o site e as páginas. Os perfis e serviços são identificados como ilustrativos no conteúdo.
- O build gera a lista de redirecionamentos para Nginx e Cloudflare Pages. A API pode ser encaminhada de Pages ao backend HTTPS.
- Fontes locais, versões menores da marca e da imagem principal e remoção de estilos legados reduzem o custo de renderização. O CSS de layout carrega antes da primeira pintura para evitar deslocamentos. Seções interativas abaixo da primeira tela são hidratadas ao entrar na área visível.

## Dependências e proteções

- Vite SSG 28.3, Unhead Vue 2.1 e PurgeCSS para geração e otimização do HTML e CSS.
- Lighthouse 13.7, Unlighthouse 0.20 e Chrome Launcher 1.2 para auditoria local e CI. O projeto usa Node.js 24 LTS a partir da versão 24.12.0, alinhado com Docker e CI.
- O Mailtrap funciona exclusivamente em Sandbox. A API valida o tipo e o tamanho do corpo, limita a frequência e escapa o conteúdo ao renderizar o e-mail. O teste de publicação procura a credencial e a implementação de e-mail nos artefatos públicos.
- Foram adicionados `Permissions-Policy` e um conjunto de diretivas CSP compatível com os recursos do template estático. A auditoria npm verificou dependências de produção e desenvolvimento.

## Escopo da auditoria

As 40 URLs canônicas formam o conjunto de páginas públicas. Aliases retornam redirecionamento. A página de erro tem código 404 e `noindex`, que é testado separadamente. O conjunto indexável de auditoria usa uma origem HTTPS reservada. A origem real da publicação deve ser configurada em `VITE_SITE_URL`. Builds sem origem e previews mantêm `noindex`.

As notas individuais são apresentadas na ordem **Performance / Accessibility / Best Practices / SEO**. Onde há três amostras para a mesma rota e dispositivo no Lighthouse, a tabela usa a menor nota em cada categoria. `—` indica ausência de medição válida. Esse valor nunca conta como aprovação.

<!-- audit-table -->

| Rota | Antes Mobile | Antes Desktop | Ap?s otimiza??es Mobile | Ap?s otimiza??es Desktop |
|---|---:|---:|---:|---:|
| `/sobre` | 35/100/100/100 | 72/100/100/100 | 73/100/100/100 | 79/100/100/100 |
| `/blog/detalhes/check-up-anual` | 44/100/100/100 | 72/100/100/100 | 79/100/100/100 | 79/100/100/100 |
| `/blog/detalhes/7` | 80/100/100/100 | 74/100/100/100 | 91/100/100/100 | 100/100/100/100 |
| `/blog/detalhes/9` | 71/100/100/100 | 73/100/100/100 | 96/100/100/100 | 100/100/100/100 |
| `/blog/detalhes/12` | 73/100/100/100 | 73/100/100/100 | 87/100/100/100 | 100/100/100/100 |
| `/blog/detalhes/10` | 75/100/100/92 | 72/100/100/100 | 82/100/100/100 | 100/100/100/100 |
| `/blog/detalhes/11` | 68/100/100/100 | 75/100/100/100 | 97/100/100/100 | 100/100/100/100 |
| `/blog/detalhes/14` | 69/100/100/100 | 73/100/100/100 | ? | ? |
| `/blog` | 53/100/100/100 | 72/100/100/100 | ? | ? |
| `/politica-de-cancelamento` | 27/100/100/100 | 75/100/100/100 | ? | ? |
| `/contato` | 62/100/100/100 | 75/100/100/100 | 75/100/100/100 | 79/100/100/100 |
| `/aviso-legal` | 76/100/100/100 | 71/100/100/100 | ? | ? |
| `/medicos/detalhes/11` | 72/100/100/100 | 74/100/100/100 | ? | ? |
| `/medicos/detalhes/12` | 67/100/100/100 | 74/100/100/100 | ? | ? |
| `/medicos/detalhes/13` | 78/100/100/100 | 74/100/100/100 | ? | ? |
| `/medicos/detalhes/14` | 73/100/100/100 | 75/100/100/100 | ? | ? |
| `/medicos/detalhes/18` | 74/100/100/100 | 75/100/100/100 | ? | ? |
| `/medicos/detalhes/19` | 53/100/100/100 | 73/100/100/100 | ? | ? |
| `/medicos/detalhes/20` | 74/100/100/100 | 71/100/100/100 | ? | ? |
| `/medicos/detalhes/34` | 76/100/100/100 | 71/100/100/100 | ? | ? |
| `/medicos` | 47/100/100/100 | 71/100/100/100 | ? | ? |
| `/perguntas-frequentes` | 67/100/100/100 | 74/100/100/100 | ? | ? |
| `/` | 58/100/100/100 | 66/100/100/100 | 71/100/100/100 | 79/100/100/100 |
| `/precos-e-pagamentos` | 53/100/100/100 | 74/100/100/100 | ? | ? |
| `/politica-de-privacidade` | 66/100/100/100 | 74/100/100/100 | ? | ? |
| `/politica-de-reembolso` | 75/100/100/100 | 75/100/100/100 | ? | ? |
| `/servicos/detalhes/37` | 70/100/100/100 | 74/100/100/100 | ? | ? |
| `/servicos/detalhes/38` | 71/100/100/100 | 73/100/100/100 | ? | ? |
| `/servicos/detalhes/35` | 77/100/100/100 | 74/100/100/100 | ? | ? |
| `/servicos/detalhes/36` | 70/100/100/100 | 74/100/100/100 | ? | ? |
| `/servicos/detalhes/39` | ? | ? | ? | ? |
| `/servicos/detalhes/40` | ? | ? | ? | ? |
| `/servicos/detalhes/41` | ? | ? | ? | ? |
| `/servicos/detalhes/42` | ? | ? | ? | ? |
| `/servicos/detalhes/43` | ? | ? | ? | ? |
| `/servicos/detalhes/46` | ? | ? | ? | ? |
| `/servicos/detalhes/47` | ? | ? | ? | ? |
| `/servicos/detalhes/geriatria` | ? | ? | ? | ? |
| `/servicos` | ? | ? | ? | ? |
| `/termos-e-condicoes` | ? | ? | ? | ? |

<!-- /audit-table -->

Os arquivos detalhados ficam em `.lighthouseci/baseline`, `.lighthouseci/pages` e `.unlighthouse`. Esses diretórios são ignorados pelo Git.

## Validações e pendências

O formulário foi exercitado com endereços `example.com` no Mailtrap Sandbox. A mensagem foi aceita com ID `5853107120`. Os limites do Emailens são verificados separadamente por cliente.

Nenhum commit, tag, release ou publicação remota foi criado durante a preparação.
