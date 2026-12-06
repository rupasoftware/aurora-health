<p align="center">
  <img
      src="https://pub-bfa3749535d64e01a6e1da3d9aef1d2a.r2.dev/images/brand/logo.png"
      alt="Aurora Health"
      width="100%"
    />
</p>

<h1 align="center">Aurora Health</h1>

<p align="center">
  Site demonstrativo de clínica médica em português do Brasil, com Vue 3 e geração estática.
</p>

<p align="center">
  <img src="https://img.shields.io/badge/Node.js-24%20LTS-339933?logo=node.js&logoColor=white" alt="Node.js 24 LTS" />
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

A Aurora Health é uma demonstração de site para uma clínica fictícia, com especialidades, perfis ilustrativos, blog, perguntas frequentes e formulário de contato. O build gera o conteúdo e os metadados no HTML. O formulário usa a API de contato do Node.js com Docker ou do Cloudflare Pages. Os dois ambientes enviam somente ao Mailtrap Sandbox.

## Conteúdo

- [Instalação local](#instalação-local)
- [Uso](#uso)
- [Documentação](#documentação)
- [Changelog](CHANGELOG.md)
- [Licença](#licença)

---

## Instalação local

Requer Node.js 24 LTS, a partir da versão 24.12.0. A partir de um clone local, execute:

```sh
npm ci
npm run dev
```

O site abre na URL impressa pelo Vite. No PowerShell, use `npm.cmd` se a execução de `npm.ps1` estiver bloqueada.

Use `npm run build` para gerar o site em `dist/` e `npm run preview` para conferir o resultado. Veja [Publicação](docs/deployment.md) para configurar a origem pública, a indexação e a API.

---

## Uso

As rotas principais estão listadas abaixo.

| Rota | Conteúdo |
|---|---|
| `/` | Home com destaques, especialidades, equipe e avaliações |
| `/sobre` | História, valores e galeria da clínica |
| `/servicos` | Catálogo de especialidades e serviços |
| `/servicos/detalhes/:slug` | Detalhes do serviço e médicos relacionados |
| `/medicos` | Diretório da equipe médica |
| `/medicos/detalhes/:slug` | Perfil do médico e serviços relacionados |
| `/blog` | Lista de artigos informativos |
| `/blog/detalhes/:slug` | Artigo completo |
| `/contato` | Dados da clínica e formulário de contato |
| `/perguntas-frequentes` | Dúvidas frequentes |
| `/politica-de-cancelamento`, `/aviso-legal`, `/precos-e-pagamentos`, `/politica-de-privacidade`, `/politica-de-reembolso`, `/termos-e-condicoes` | Políticas e documentos legais |

O formulário em `/contato` aceita contexto pela URL e usa os catálogos de serviços e médicos para preencher as opções.

---

## Documentação

- [Arquitetura](docs/architecture.md)
- [Configuração](docs/configuration.md)
- [Personalização](docs/customization.md)
- [Publicação](docs/deployment.md)
- [E-mail](docs/email.md)
- [Qualidade](docs/quality.md)
- [Preparação do release 1.0.0](docs/release-1.0.0.md)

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
