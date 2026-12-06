# Qualidade

| Comando | Verificação |
|---|---|
| `npm run lint` | ESLint |
| `npm run build` | Geração estática da produção |
| `npm run test:static` | HTML, links, SEO e credenciais ausentes do build |
| `npm run test:unit` | Validação e formatação no frontend e no servidor |
| `npm run test:integration` | API de contato e transporte de e-mail simulado |
| `npm run test:e2e` | Navegação e formulário no Playwright, em desktop e mobile |
| `npm run test:email` | Nota mínima de 95 por cliente no Emailens |
| `npm run test:performance:budgets` | Limites de JavaScript e CSS comprimidos |
| `npm run test:performance` | Lighthouse com mínimo de 95 por página, categoria e dispositivo |
| `npm run test:unlighthouse` | Cobertura complementar de todas as rotas em Mobile e Desktop, com mínimo de 95 |
| `npm run test:security` | Headers e rotas servidas pelo Nginx |
| `npm run test:performance:container` | Gzip e cache no Nginx |
| `npm run assets:unused` | Assets sem referência literal para revisão |

Instale o Chromium com `npx playwright install chromium`. Antes de auditar SEO da publicação, gere o build com uma origem HTTPS configurada. O CI usa uma origem de teste reservada. Previews com `noindex` mantêm a diretiva e têm penalidade de SEO intencional. Lighthouse mede `/` e `/contato` três vezes por dispositivo e aplica o limite a cada rodada. O GitHub Actions anexa relatórios detalhados ao artefato `lighthouse-reports`.

Para os testes do Nginx, suba `docker compose up --build --wait`. O comando local `act push -W .github/workflows/ci.yml --matrix os:ubuntu-latest` usa runners Linux em contêiner. O runner Windows requer o GitHub Actions ou um executor Windows nativo. O CodeQL local pode depender de acesso aos downloads e aos serviços do GitHub.
