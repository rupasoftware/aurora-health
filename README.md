# Aurora Health

Site demonstrativo de uma clínica fictícia, em português do Brasil, com Vue 3, Vue Router e Vite. As páginas e interações vieram do Medics Healthcare.

## Executar

Requer Node.js 22.18 ou posterior na série 22, ou Node.js 24.12 ou posterior.

```sh
npm ci
npm run dev
```

O site abre na URL impressa pelo Vite. No PowerShell, use `npm.cmd` se a execução de `npm.ps1` estiver bloqueada.

## Organização

| Diretório | Responsabilidade |
|---|---|
| `src/app` | Layout, configuração e rotas |
| `src/domains` | Componentes Vue, conteúdo em `content.js` e estilos Sass agrupados por domínio |
| `src/shared` | Componentes, tokens e estilos reutilizados entre domínios |
| `public/medics` | Imagens, fontes e folhas de estilo herdadas do site anterior |
| `test` | Testes unitários e de navegação |

O ponto de entrada dos estilos é `src/shared/styles/main.scss`. Ele carrega os parciais com `@use`. Os demais arquivos Sass usam o prefixo `_`, inclusive os estilos com escopo vinculados aos componentes Vue. Os tokens de cor, espaçamento e superfícies ficam em `src/shared/styles/base/_tokens.scss`.

As rotas principais são `/sobre`, `/servicos`, `/medicos`, `/blog`, `/contato` e `/perguntas-frequentes`. Os endereços anteriores continuam funcionando como aliases.

Os dados fictícios da clínica ficam em `src/app/config/site.js`. O formulário usa os catálogos de serviços e médicos para aceitar o contexto da URL. Ele valida os dados e monta um rascunho `mailto:` para revisão no aplicativo de e-mail.

## Verificar e publicar

```sh
npm run lint
npm run test:unit
npx playwright install chromium
npm run test:e2e
npm run test:performance:budgets
```

Use `npm run preview` para verificar o build localmente. Publique `dist/` na raiz do host e configure o fallback para `index.html` nas rotas da aplicação. Sirva `/medics/` e `/assets/` como arquivos estáticos.

Com o Docker em execução, `docker compose up --build --wait` serve o build pelo Nginx na porta 8080. Use `npm run test:security` para verificar as respostas do servidor.
