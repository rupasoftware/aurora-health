<p align="center">
  <img
      src="https://pub-bfa3749535d64e01a6e1da3d9aef1d2a.r2.dev/images/brand/logo.png"
      alt="Aurora Health"
      width="100%"
    />
</p>

<h1 align="center">Aurora Health</h1>

<p align="center">
  Site de clínica médica em português do Brasil, feito com Vue 3, Vue Router e Vite.
</p>

<p align="center">
  <img src="https://img.shields.io/badge/Node.js-22.18%20%7C%2024.12-339933?logo=node.js&logoColor=white" alt="Node.js 22.18 and 24.12" />
  <img src="https://img.shields.io/badge/platform-Web-555555" alt="Web" />
  <img src="https://img.shields.io/badge/type-Website-222222" alt="Website" />
  <a href="LICENSE"><img src="https://img.shields.io/github/license/rupasoftware/aurora-health?color=blue" alt="License" /></a>
  <a href="https://github.com/rupasoftware/aurora-health/actions/workflows/ci.yml"><img src="https://github.com/rupasoftware/aurora-health/actions/workflows/ci.yml/badge.svg" alt="CI" /></a>
</p>

<p align="center">
  🇧🇷 <strong>Proudly made in Brazil.</strong>
</p>

---

## Visão geral

A Aurora Health apresenta especialidades médicas, perfis da equipe, blog informativo, perguntas frequentes e formulário de contato. O conteúdo é estático e o formulário monta um rascunho `mailto:` para revisão no aplicativo de e-mail.

## Conteúdo

- [Instalação local](#instalação-local)
- [Uso](#uso)
- [Configuração do projeto](#configuração-do-projeto)
- [Organização](#organização)
- [Desenvolvimento](#desenvolvimento)
- [Publicação](#publicação)
- [Licença](#licença)

---

## Instalação local

Requer Node.js 22.18 ou posterior na série 22, ou Node.js 24.12 ou posterior. A partir de um clone local, execute:

```sh
npm ci
npm run dev
```

O site abre na URL impressa pelo Vite. No PowerShell, use `npm.cmd` se a execução de `npm.ps1` estiver bloqueada.

---

## Uso

As rotas principais estão listadas abaixo.

| Rota | Conteúdo |
|---|---|
| `/` | Home com destaques, especialidades, equipe e avaliações |
| `/sobre` | História, valores e galeria da clínica |
| `/servicos` | Catálogo de especialidades e serviços |
| `/servicos/detalhes/:id` | Detalhes do serviço e médicos relacionados |
| `/medicos` | Diretório da equipe médica |
| `/medicos/detalhes/:id` | Perfil do médico e serviços relacionados |
| `/blog` | Lista de artigos informativos |
| `/blog/detalhes/:id` | Artigo completo |
| `/contato` | Dados da clínica e formulário de contato |
| `/perguntas-frequentes` | Dúvidas frequentes |
| `/politica-de-cancelamento`, `/aviso-legal`, `/precos-e-pagamentos`, `/politica-de-privacidade`, `/politica-de-reembolso`, `/termos-e-condicoes` | Políticas e documentos legais |

O formulário em `/contato` aceita contexto pela URL, valida os dados e prepara o rascunho de e-mail. Ele usa os catálogos de serviços e médicos para preencher as opções.

---

## Configuração do projeto

Os dados da clínica ficam em `src/app/config/site.js`. A navegação principal fica em `src/app/config/navigation.js`.

Os textos da interface são separados por domínio em `content.js`, e os textos compartilhados ficam em `src/shared/ui/content.js`. O ponto de entrada dos estilos é `src/shared/styles/main.scss`, que carrega os parciais com `@use`. Os tokens de cor, espaçamento e superfícies ficam em `src/shared/styles/base/_tokens.scss`.

**Segurança.** O formulário não envia dados para um servidor: ele apenas monta um rascunho no aplicativo de e-mail do visitante. Nenhuma credencial é necessária para executar o site.

---

## Organização

| Diretório | Responsabilidade |
|---|---|
| `src/app` | Layout, configuração e rotas |
| `src/domains` | Componentes Vue, conteúdo em `content.js` e estilos Sass agrupados por domínio |
| `src/shared` | Componentes, tokens e estilos reutilizados entre domínios |
| `public` | Imagens, fontes, folhas de estilo e favicon servidos estaticamente |
| `test` | Testes unitários, de navegação, de segurança e de performance |

Os arquivos Sass usam o prefixo `_`, inclusive os estilos com escopo vinculados aos componentes Vue. Importações dentro de `src` usam o alias `@`, configurado em `vite.config.js`.

---

## Desenvolvimento

| Tarefa | Comando |
|---|---|
| Executar o linter | `npm run lint` |
| Rodar testes unitários | `npm run test:unit` |
| Rodar testes de navegação | `npm run test:e2e` |
| Rodar testes de segurança | `npm run test:security` |
| Verificar orçamentos de performance | `npm run test:performance:budgets` |
| Verificar gzip e cache no Nginx | `npm run test:performance:container` |
| Auditar performance, acessibilidade, boas práticas e SEO com Lighthouse | `npm run test:performance` |
| Gerar o build de produção | `npm run build` |

O CI exige pelo menos 95 pontos em cada categoria nas três medições de `/` e `/contato`. Os relatórios ficam no artefato `lighthouse-reports`.

Na primeira execução dos testes de navegação, instale o navegador do Playwright:

```sh
npx playwright install chromium
npm run test:e2e
```

### Docker local

Com o Docker em execução, suba o build servido pelo Nginx na porta 8080:

```sh
docker compose up --build --wait
npm run test:security
npm run test:performance:container
docker compose down
```

---

## Publicação

Use `npm run preview` para verificar o build localmente. Publique `dist/` na raiz do host e configure o fallback para `index.html` nas rotas da aplicação. Sirva `/assets/` como arquivos estáticos.

### Imagens no Cloudflare R2

O conteúdo de [`public/images`](public/images) está pronto para upload. Preserve as pastas `brand/`, `clinic/`, `consultations/`, `team/` e `blog/` nas chaves dos objetos.

- Se `images` for o nome do bucket, envie o **conteúdo** de `public/images/` para a raiz do bucket e configure `VITE_R2_IMAGES_URL=https://imagens.seu-dominio.com`.
- Se `images/` for um prefixo dentro do bucket, envie a **pasta** `images/` e configure `VITE_R2_IMAGES_URL=https://imagens.seu-dominio.com/images`.

O site usa a URL pública do bucket atual com o prefixo `images/` por padrão. Para usar outro bucket, defina `VITE_R2_IMAGES_URL` com a URL pública. Para trabalhar com os arquivos locais, defina `VITE_R2_IMAGES_URL=/images`. [Domínios públicos para buckets R2](https://developers.cloudflare.com/r2/buckets/public-buckets/)

Para reotimizar a pasta, execute `touro optimize public/images --no-config --verify --quality 80` a partir da raiz do Aurora. [Touro](https://github.com/rupasoftware/touro)

---

## Licença

Aurora Health é distribuído sob a [Licença MIT](LICENSE).

As fotografias ilustrativas são distribuídas sob a [licença Pexels](https://www.pexels.com/license/). Fotos originais: [3714743](https://www.pexels.com/photo/3714743/), [4989168](https://www.pexels.com/photo/4989168/), [5214997](https://www.pexels.com/photo/5214997/), [6129646](https://www.pexels.com/photo/6129646/), [6762869](https://www.pexels.com/photo/6762869/), [6899544](https://www.pexels.com/photo/6899544/), [7195562](https://www.pexels.com/photo/7195562/), [7653091](https://www.pexels.com/photo/7653091/), [7904463](https://www.pexels.com/photo/7904463/), [8376266](https://www.pexels.com/photo/8376266/), [12454146](https://www.pexels.com/photo/12454146/), [12660379](https://www.pexels.com/photo/12660379/), [19596247](https://www.pexels.com/photo/19596247/), [36103795](https://www.pexels.com/photo/36103795/), [39192354](https://www.pexels.com/photo/39192354/), [39192359](https://www.pexels.com/photo/39192359/).

---

<p align="center">
  <strong>Aurora Health</strong>
  <br />
  <sub>Site de clínica médica · Mantido por <a href="https://github.com/rupasoftware">RUPA Software</a></sub>
</p>
