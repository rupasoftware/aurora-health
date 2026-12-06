# Configuração

Use Node.js 24 LTS, a partir da versão 24.12.0. Execute `npm ci` e `npm run dev` na raiz.

Copie `.env.example` para `.env` ao configurar o envio de e-mail. As credenciais são lidas no servidor. Variáveis com prefixo `VITE_` podem entrar no build web e devem conter apenas informações públicas. Consulte [E-mail](email.md) para os valores do Mailtrap.

`VITE_R2_IMAGES_URL=/images` usa os arquivos de `public/images`. Este é o padrão. Para apontar para outro bucket, informe uma URL HTTPS pública e publique as pastas `brand`, `blog`, `doctors`, `facilities` e `services` sob essa base. O bucket histórico continua usando as chaves originais quando configurado explicitamente.

`VITE_SITE_URL` define a origem HTTPS da publicação para canonical, Open Graph e sitemap. Uma compilação sem origem inclui `noindex, follow` e um sitemap vazio. Use `VITE_SITE_INDEXABLE=false` em homologação. O preview do Cloudflare Pages também usa `noindex` mesmo quando a origem está configurada. Defina `CF_PAGES_PRODUCTION_BRANCH` se a branch de produção diferir de `main`.

Se os arquivos estiverem sob um prefixo no bucket, acrescente esse prefixo à URL. Para reotimizar as imagens locais, execute `touro optimize public/images --no-config --verify --quality 80`. [Domínios públicos para buckets R2](https://developers.cloudflare.com/r2/buckets/public-buckets/) · [Touro](https://github.com/rupasoftware/touro)

`HOST_PORT` define a porta local do Nginx no Docker Compose. O padrão é `8080`.
