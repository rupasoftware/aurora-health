<p align="center">
  <img
      src="public/images/brand/logo.png"
      alt="Aurora Health"
      width="100%"
    />
</p>

<h1 align="center">Aurora Health</h1>

<p align="center">
  A demo clinic website built with Vue 3 and Vite SSG.
</p>

<p align="center">
  <img src="https://img.shields.io/badge/Node.js-24%20LTS-339933?logo=node.js&logoColor=white" alt="Node.js 24 LTS" />
  <img src="https://img.shields.io/badge/platform-Web-555555" alt="Web" />
  <img src="https://img.shields.io/badge/type-Website-222222" alt="Website" />
  <a href="LICENSE"><img src="https://img.shields.io/github/license/rupasoftware/aurora-health?color=blue" alt="License" /></a>
  <a href="https://github.com/rupasoftware/aurora-health/actions/workflows/ci.yml"><img src="https://github.com/rupasoftware/aurora-health/actions/workflows/ci.yml/badge.svg" alt="CI" /></a>
</p>

---

## Overview

A demo website for a fictional clinic, with specialties, staff profiles, articles, FAQs, and a contact form. Vite SSG prerenders the public pages and their metadata. The Node.js API delivers demo messages through Mailtrap Sandbox.

## Getting Started

Use Node.js 24.12 or later.

```sh
npm ci
npm run dev
```

Vite prints the local URL. If PowerShell blocks `npm.ps1`, use `npm.cmd`.

## Pages

| Route | Content |
| --- | --- |
| `/` | Clinic overview |
| `/sobre` | History and facilities |
| `/servicos`, `/servicos/detalhes/:slug` | Medical services |
| `/medicos`, `/medicos/detalhes/:slug` | Staff directory and profiles |
| `/blog`, `/blog/detalhes/:slug` | Articles |
| `/contato` | Contact form |
| `/perguntas-frequentes` | FAQs |
| `/politica-de-cancelamento`, `/aviso-legal`, `/precos-e-pagamentos`, `/politica-de-privacidade`, `/politica-de-reembolso`, `/termos-e-condicoes` | Policies and legal documents |

## Project Structure

| Path | Responsibility |
| --- | --- |
| `src/app/` | Layout, routing, and page metadata |
| `src/domains/` | Clinic pages, catalogs, and contact rules |
| `src/shared/` | Reusable components and styles |
| `server/` | Contact API and email templates |
| `public/images/` | Local images grouped by purpose |

## Configuration

Set `VITE_SITE_URL` to the public HTTPS origin. Use `VITE_SITE_INDEXABLE=false` in staging. See [the environment example](.env.example) for server-side Mailtrap settings. The contact form uses the service and staff catalogs to prefill context from the URL.

## Build and Deployment

```sh
npm run build
npm run preview
```

The build writes static pages to `dist/`. Run `docker compose up --build --wait` to serve those pages with Nginx and proxy `/api/contact` to the Node.js API.

## Development

```sh
npm run lint
npm run test:unit
npm run test:integration
npm run test:static
npx playwright install chromium
npm run test:e2e
```

See the [changelog](CHANGELOG.md) for release history.

## License

[MIT License](LICENSE).

Illustrative photos are distributed under the [Pexels license](https://www.pexels.com/license/). Original photos: [3714743](https://www.pexels.com/photo/3714743/), [4989168](https://www.pexels.com/photo/4989168/), [5214997](https://www.pexels.com/photo/5214997/), [6129646](https://www.pexels.com/photo/6129646/), [6762869](https://www.pexels.com/photo/6762869/), [6899544](https://www.pexels.com/photo/6899544/), [7195562](https://www.pexels.com/photo/7195562/), [7653091](https://www.pexels.com/photo/7653091/), [7904463](https://www.pexels.com/photo/7904463/), [8376266](https://www.pexels.com/photo/8376266/), [12454146](https://www.pexels.com/photo/12454146/), [12660379](https://www.pexels.com/photo/12660379/), [19596247](https://www.pexels.com/photo/19596247/), [36103795](https://www.pexels.com/photo/36103795/), [39192354](https://www.pexels.com/photo/39192354/), [39192359](https://www.pexels.com/photo/39192359/).

---

Maintained by [RUPA Software](https://github.com/rupasoftware).
