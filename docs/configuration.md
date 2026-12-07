# Configuração

Use Node.js 24 LTS, a partir da versão 24.12.0. Execute `npm ci` e `npm run dev` na raiz.

Copie `.env.example` para `.env` ao configurar o envio de e-mail. As credenciais são lidas no servidor. Variáveis com prefixo `VITE_` podem entrar no build web e devem conter apenas informações públicas. Consulte [E-mail](email.md) para os valores do Mailtrap.

As imagens locais ficam em `public/images/`, agrupadas em `brand`, `blog`, `doctors`, `facilities` e `services`.

`VITE_SITE_URL` define a origem HTTPS da publicação para canonical, Open Graph e sitemap. Uma compilação sem origem inclui `noindex, follow` e um sitemap vazio. Use `VITE_SITE_INDEXABLE=false` em homologação.

Para otimizar e verificar as imagens locais, execute `touro optimize public/images --verify --quality 80`. Consulte o [Touro](https://github.com/rupasoftware/touro).

`HOST_PORT` define a porta local do Nginx no Docker Compose. O padrão é `8080`.
