# Aurora Health 1.0.0

**NOT READY.** O desempenho mobile abaixo de 95 bloqueia a publicação. A aprovação também depende da cobertura completa das auditorias da versão final e dos jobs de CI pendentes. O Unlighthouse também reprovou em Performance Desktop. Os critérios permanecem em 95 por página, categoria, dispositivo e template.

## Implementação

- A versão `1.0.0` já constava no manifesto e no lockfile. O changelog registra as mudanças novas junto ao histórico real. Nenhuma versão de dependência mudou. Vue, Vue Router, Vite SSG e Unhead foram movidos para as dependências de desenvolvimento, reduzindo de 255 para 34 as entradas de runtime no lockfile. A imagem da API caiu de 549 MB para 343 MB. O Wrangler 4.171.0 foi executado via `npx`.
- Slugs explícitos e verificados para 8 médicos, 12 serviços e 7 artigos. Vinte e cinco endereços canônicos numéricos foram substituídos. `geriatria` e `check-up-anual` já tinham URLs descritivas. IDs internos continuam nos relacionamentos e aceitos no preenchimento de links antigos de contato.
- O build gera **40 páginas públicas e uma 404**, além de **73 redirecionamentos 301** para Nginx, Cloudflare Pages e o preview. Cada rota pública usa seu próprio título, descrição, canonical, Open Graph, Twitter Cards e JSON-LD. HTML, imagens, âncoras, links internos, sitemap, robots e as diretivas de indexação foram verificados.
- O Pages processa `POST /api/contact` e usa HTTPS para o Mailtrap Sandbox. O Node.js segue disponível em Docker. Os dois ambientes compartilham a validação, a composição da mensagem e a origem dos templates HTML e texto. O formulário informa que requer dados fictícios.
- Validação de campos e tamanho, escape de HTML, campo-armadilha e limites de requisições foram exercitados. O limite total do Pages vale por instância. A regra de borda e as credenciais do domínio público ainda precisam ser configuradas antes da publicação.
- O check de assets encontrou **0 candidatos em 31 arquivos públicos analisados**. As remoções já existentes em `archive/local-fonts` foram preservadas. CSS legado continua como insumo da compilação. Cache BuildKit e imagens locais foram reaproveitados. O act executa um job por vez e reaproveita Actions locais. Os caches de npm e Chromium já baixados podem ser reutilizados em volumes locais. O Playwright em CI reutiliza o build produzido no teste de orçamento.

## Verificações locais

| Verificação | Resultado |
|---|---|
| ESLint | Passou com zero avisos. Verificação nativa com Node 26 e no runner Linux com Node 24 |
| Testes unitários e integridade de slugs | 6 aprovados |
| Integração Node.js e Pages | 3 aprovados |
| Playwright Desktop e Mobile | 24 aprovados na rodada Windows, 2 cenários de contato aprovados após reforçar o formulário e 24 aprovados no act Ubuntu na revisão final, incluindo a seleção da imagem da home |
| Build SSG, HTML estático e orçamento JS/CSS | 41 páginas. 4 testes estáticos e 1 teste de orçamento aprovados |
| Dependências | `npm audit --audit-level=low` registrou 0 vulnerabilidades |
| Docker, Compose e Nginx | API e Nginx saudáveis no Compose. A imagem estática foi reaproveitada após reclassificar as dependências da API. Nginx validado com `nginx -t`, 4 testes de segurança e 1 teste de cache/gzip |
| Wrangler | As 40 páginas retornaram 200 e os 73 endereços antigos retornaram 301 com query preservada, tanto no Wrangler quanto no Nginx. Slugs inexistentes e arquivos privados retornaram 404. O Wrangler confirmou um envio fictício com HTTP 204 |
| Privacidade | Verificação do build passou sem arquivos privados e sem credenciais ou código de e-mail nos artefatos públicos |

### Emailens

Menor nota entre 21 clientes por template renderizado. Os templates contêm HTML e texto UTF-8.

| Template | Pontuação |
|---|---:|
| Contato com retorno por e-mail | 100/100 |
| Contato com retorno por telefone | 100/100 |
| Confirmação | 100/100 |

### GitHub Actions com act

O primeiro `checks` falhou no checkout porque o Playwright recriou `test-results` durante a cópia. A segunda tentativa passou pelo lint, testes leves e build, mas o Chromium Linux não abriu por falta de `libnspr4.so`. O workflow passou a instalar as bibliotecas do Chromium no Linux. A primeira verificação após ajustar o HTML do e-mail detectou uma regressão na marcação do link de resposta, corrigida e retestada. O CodeQL resolveu as referências das Actions após atualizar o cache, mas o job local requer um `GITHUB_TOKEN` configurado. A matriz Windows requer um runner Windows, pois o act local utiliza contêineres Linux. Logs no diretório temporário do Windows.

| Job | Resultado | Log |
|---|---|---|
| `checks (Ubuntu)` | Falhou. Consulte o log local. | `aurora-act-checks-retry.log` |
| `checks (Ubuntu, última tentativa)` | Passou. | `aurora-act-checks-reverified.log` |
| `email-compatibility` | Passou. | `aurora-act-email-final.log` |
| `codeql (após atualizar cache da Action)` | Falhou. Consulte o log local. | `aurora-act-codeql-final.log` |
| `container` | Passou. | `aurora-act-container.log` |
| `lighthouse` | Sem resultado registrado nesta rodada. | `aurora-act-lighthouse.log` |

## Lighthouse e Unlighthouse

Lighthouse registrou **88/88 amostras**, com **26 abaixo do mínimo ou inválidas**. Essa rodada usou o build com slugs anterior ao reforço do texto e das proteções do formulário. Unlighthouse registrou **80/80 medições válidas** no build após as mudanças no formulário. Ambos os conjuntos precedem o ajuste da imagem da home em telas estreitas. A ordem é **Performance / Accessibility / Best Practices / SEO**. No Lighthouse, as 26 reprovações de Performance Mobile afetaram 23 rotas. No Unlighthouse, Performance reprovou em 1 das 40 rotas Mobile e nas 40 rotas Desktop. As demais categorias passaram em ambos os conjuntos. O Unlighthouse mediu os dois dispositivos com rede simulada de 1,6 Mbps e CPU 1×, enquanto o Lighthouse usa os perfis padrão próprios de cada dispositivo. Em rotas com mais de uma amostra, Lighthouse usa a menor nota por categoria. **—** indica ausência de medição válida.

| Página | Lighthouse Mobile | Lighthouse Desktop | Unlighthouse Mobile | Unlighthouse Desktop |
|---|---:|---:|---:|---:|
| `/sobre` | 95/100/100/100 | 100/100/100/100 | 99/100/100/100 | 82/100/100/100 |
| `/blog/detalhes/check-up-anual` | 94/100/100/100 | 100/100/100/100 | 95/100/100/100 | 90/100/100/100 |
| `/blog/detalhes/planejar-primeira-visita` | 89/100/100/100 | 100/100/100/100 | 100/100/100/100 | 90/100/100/100 |
| `/blog/detalhes/informacoes-da-aurora-health` | 92/100/100/100 | 100/100/100/100 | 99/100/100/100 | 89/100/100/100 |
| `/blog/detalhes/preencher-formulario-de-contato` | 87/100/100/100 | 100/100/100/100 | 100/100/100/100 | 84/100/100/100 |
| `/blog/detalhes/navegar-pelos-servicos` | 90/100/100/100 | 100/100/100/100 | 100/100/100/100 | 90/100/100/100 |
| `/blog/detalhes/escolher-especialidade-certa` | 95/100/100/100 | 100/100/100/100 | 100/100/100/100 | 84/100/100/100 |
| `/blog/detalhes/o-que-esperar-do-site` | 96/100/100/100 | 99/100/100/100 | 100/100/100/100 | 87/100/100/100 |
| `/blog` | 74/100/100/100 | 100/100/100/100 | 96/100/100/100 | 83/100/100/100 |
| `/politica-de-cancelamento` | 85/100/100/100 | 100/100/100/100 | 99/100/100/100 | 89/100/100/100 |
| `/contato` | 81/100/100/100 | 100/100/100/100 | 100/100/100/100 | 82/100/100/100 |
| `/aviso-legal` | 98/100/100/100 | 100/100/100/100 | 99/100/100/100 | 88/100/100/100 |
| `/medicos/detalhes/carlos-eduardo-silva` | 61/100/100/100 | 100/100/100/100 | 100/100/100/100 | 89/100/100/100 |
| `/medicos/detalhes/fernanda-oliveira-costa` | 99/100/100/100 | 100/100/100/100 | 100/100/100/100 | 86/100/100/100 |
| `/medicos/detalhes/roberto-almeida-santos` | 87/100/100/100 | 100/100/100/100 | 100/100/100/100 | 85/100/100/100 |
| `/medicos/detalhes/juliana-mendes-pereira` | 97/100/100/100 | 99/100/100/100 | 98/100/100/100 | 90/100/100/100 |
| `/medicos/detalhes/mariana-rocha-lima` | 94/100/100/100 | 100/100/100/100 | 100/100/100/100 | 85/100/100/100 |
| `/medicos/detalhes/ricardo-nunes-ferreira` | 91/100/100/100 | 100/100/100/100 | 100/100/100/100 | 90/100/100/100 |
| `/medicos/detalhes/andre-barbosa-souza` | 56/100/100/100 | 100/100/100/100 | 100/100/100/100 | 89/100/100/100 |
| `/medicos/detalhes/luciana-alves-gomes` | 97/100/100/100 | 100/100/100/100 | 98/100/100/100 | 86/100/100/100 |
| `/medicos` | 88/100/100/100 | 100/100/100/100 | 100/100/100/100 | 84/100/100/100 |
| `/perguntas-frequentes` | 53/100/100/100 | 100/100/100/100 | 100/100/100/100 | 91/100/100/100 |
| `/` | 63/100/100/100 | 100/100/100/100 | 94/100/100/100 | 79/100/100/100 |
| `/precos-e-pagamentos` | 63/100/100/100 | 100/100/100/100 | 100/100/100/100 | 89/100/100/100 |
| `/politica-de-privacidade` | 75/100/100/100 | 100/100/100/100 | 100/100/100/100 | 90/100/100/100 |
| `/politica-de-reembolso` | 97/100/100/100 | 100/100/100/100 | 100/100/100/100 | 92/100/100/100 |
| `/servicos/detalhes/cardiologia` | 85/100/100/100 | 100/100/100/100 | 99/100/100/100 | 88/100/100/100 |
| `/servicos/detalhes/pediatria` | 96/100/100/100 | 100/100/100/100 | 99/100/100/100 | 88/100/100/100 |
| `/servicos/detalhes/otorrinolaringologia` | 98/100/100/100 | 100/100/100/100 | 99/100/100/100 | 89/100/100/100 |
| `/servicos/detalhes/dermatologia` | 88/100/100/100 | 100/100/100/100 | 99/100/100/100 | 86/100/100/100 |
| `/servicos/detalhes/ortopedia` | 86/100/100/100 | 100/100/100/100 | 98/100/100/100 | 86/100/100/100 |
| `/servicos/detalhes/ginecologia-e-obstetricia` | 98/100/100/100 | 100/100/100/100 | 99/100/100/100 | 87/100/100/100 |
| `/servicos/detalhes/medicina-de-familia-e-diabetologia` | 82/100/100/100 | 100/100/100/100 | 100/100/100/100 | 88/100/100/100 |
| `/servicos/detalhes/cirurgia-geral` | 99/100/100/100 | 100/100/100/100 | 99/100/100/100 | 88/100/100/100 |
| `/servicos/detalhes/laboratorio-e-diagnostico` | 91/100/100/100 | 100/100/100/100 | 99/100/100/100 | 88/100/100/100 |
| `/servicos/detalhes/psiquiatria-e-neuropsiquiatria` | 99/100/100/100 | 100/100/100/100 | 99/100/100/100 | 81/100/100/100 |
| `/servicos/detalhes/fisioterapia` | 97/100/100/100 | 100/100/100/100 | 99/100/100/100 | 86/100/100/100 |
| `/servicos/detalhes/geriatria` | 99/100/100/100 | 100/100/100/100 | 99/100/100/100 | 90/100/100/100 |
| `/servicos` | 99/100/100/100 | 100/100/100/100 | 99/100/100/100 | 89/100/100/100 |
| `/termos-e-condicoes` | 98/100/100/100 | 100/100/100/100 | 100/100/100/100 | 89/100/100/100 |

## Reteste após otimizar a imagem da home

O Chrome recebeu a imagem mobile de 37.232 bytes nas três amostras da home. A rodada anterior transferia o arquivo de 107.268 bytes nessa viewport. O reteste usou os mesmos critérios de pontuação, com as auditorias do navegador em série.

| Página | Medição | Performance / Accessibility / Best Practices / SEO |
|---|---|---:|
| `/` | Lighthouse Mobile, amostra 1 | 94/100/100/100 |
| `/` | Lighthouse Mobile, amostra 2 | 99/100/100/100 |
| `/` | Lighthouse Mobile, amostra 3 | 99/100/100/100 |
| `/contato` | Lighthouse Mobile | 96/100/100/100 |
| `/perguntas-frequentes` | Lighthouse Mobile | 99/100/100/100 |
| `/` | Unlighthouse Mobile | 98/100/100/100 |
| `/` | Unlighthouse Desktop | 78/100/100/100 |

Os resultados do reteste ficam em `.lighthouseci/diagnostic/release-final` e em `.unlighthouse/diagnostic-home-mobile` e `.unlighthouse/diagnostic-home-desktop`. As falhas continuam bloqueando a publicação. O job `lighthouse` no act permanece pendente. As auditorias locais já reprovaram e uma rodada completa adicional no act foi adiada até a correção do desempenho.

## Continuidade

- Os relatórios por página ficam em `.lighthouseci/pages` e `.unlighthouse`. A rodada anterior à migração fica no histórico deste documento e nos artefatos locais existentes. Preserve as medições ao retomar.
- Investigue o tempo de bloqueio da thread principal em Mobile. As primeiras amostras da home e de contato também coincidiram com build Docker e Playwright. O relatório de rede confirmou que a home carregava 107 KB de imagem em uma viewport mobile que ultrapassava o limite do `srcset` por um pixel. A seleção explícita para telas de até 600 px reduz o arquivo para 37 KB. Repita as medições afetadas com Chromium isolado, mantendo os perfis e critérios atuais.
- Use um único build com `VITE_SITE_URL=https://aurora-health.example` e imagens locais para executar Lighthouse e Unlighthouse em série. Acompanhe os jobs do act e verifique a matriz Windows antes de aprovar o release.
- Configure a origem real, os Secrets e o limite de borda conforme [Publicação](deployment.md). Nenhum commit, push, tag, release ou deploy foi realizado nesta rodada.
