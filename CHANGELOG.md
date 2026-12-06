# Changelog

Todas as mudanças relevantes do Aurora Health são documentadas aqui.
O formato segue [Keep a Changelog 1.1.0](https://keepachangelog.com/en/1.1.0/) e o projeto adota [Semantic Versioning](https://semver.org/).

## [Unreleased]

## 1.0.0 - 2026-12-06

Data de preparação da versão. A publicação e a tag dependem da aprovação do release.

### Added

- API de contato com Mailtrap, templates em HTML e texto simples, validação no servidor e auditoria Emailens. [`333aa20`](https://github.com/rupasoftware/aurora-health/commit/333aa20)
- HTML estático para as páginas públicas, metadados por rota, canonical configurável, compartilhamento social, sitemap e página 404.
- Auditoria Lighthouse e Unlighthouse por rota e dispositivo, além do teste de conteúdo estático e da checagem de credenciais no build.

### Changed

- URLs de médicos, serviços e artigos usam slugs explícitos. Os endereços legados conhecidos redirecionam com HTTP 301.
- A função de contato no Cloudflare Pages entrega diretamente ao Mailtrap Sandbox e compartilha a validação e os templates do servidor Node.js.
- A imagem principal usa a versão reduzida em telas estreitas. O contêiner da API instala apenas as dependências de execução do servidor.

- Agrupamento de páginas por domínio, separação do backend e documentação de arquitetura, configuração, publicação, e-mail e qualidade.
- Imagens e fontes principais servidas localmente por padrão. Um CDN HTTPS permanece configurável.
- O modo Sandbox é obrigatório para o envio de demonstração.

### Fixed

- Favicon PNG da marca Aurora Health. [`ddd0065`](https://github.com/rupasoftware/aurora-health/commit/ddd0065)
- Rotas inexistentes retornam HTTP 404 com conteúdo estático. Links legados continuam encaminhando para os endereços atuais.

### Removed

- Folhas de estilo de plugins legados sem uso nas páginas e carregamento externo das fontes principais.

## 0.1.0 - 2026-12-05

### Added

- Site demonstrativo em português com catálogo de especialidades, perfis, blog, páginas de políticas e contato. [`a8f5455`](https://github.com/rupasoftware/aurora-health/commit/a8f5455)
- Banners de contato e ajustes nas páginas editoriais. [`43e63f2`](https://github.com/rupasoftware/aurora-health/commit/43e63f2)
- Verificações de qualidade e segurança no CI. [`d9e3397`](https://github.com/rupasoftware/aurora-health/commit/d9e3397)

### Changed

- Consolidação do layout, dos componentes, dos domínios e dos arquivos Sass. [`11d9a61`](https://github.com/rupasoftware/aurora-health/commit/11d9a61) · [`11db36c`](https://github.com/rupasoftware/aurora-health/commit/11db36c) · [`75d5d8d`](https://github.com/rupasoftware/aurora-health/commit/75d5d8d) · [`74d01f6`](https://github.com/rupasoftware/aurora-health/commit/74d01f6)
- Nova marca, imagens no R2 e fontes do Google Fonts. [`a1d0873`](https://github.com/rupasoftware/aurora-health/commit/a1d0873) · [`1bb90b7`](https://github.com/rupasoftware/aurora-health/commit/1bb90b7)

### Fixed

- Padronização do cabeçalho e do rodapé. [`3fcc16c`](https://github.com/rupasoftware/aurora-health/commit/3fcc16c
