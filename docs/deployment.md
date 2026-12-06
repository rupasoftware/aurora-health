# Publicação

Configure a [origem pública](configuration.md) para o build e execute `docker compose up -d --build --wait`. O serviço `app` serve o HTML estático por Nginx e encaminha `/api/contact` para `contact-api`. Configure HTTPS no proxy público e injete as [variáveis de e-mail](email.md) no ambiente do Compose.

O Compose configura `CONTACT_RATE_LIMIT_AT_PROXY=1` porque o Nginx já limita requisições ao endpoint. O processo Node aplica o limite por endereço IP quando executado diretamente. Ao publicar com outro proxy, configure a limitação no proxy antes de delegar essa função a ele.

Para hospedagem separada, sirva `dist/` com URLs sem extensão resolvidas para `$uri.html`, aplique os redirecionamentos legados e configure `404.html` como página de erro com status 404. Encaminhe `/api/contact` ao processo `node server/index.js`, na porta 3000. Use `node --env-file=.env server/index.js` para carregar as variáveis locais.

No **Cloudflare Pages**, use `npm run build` e o diretório de saída `dist`. A função em `functions/api/contact.js` recebe `CONTACT_API_ORIGIN` no ambiente de execução e encaminha ao backend HTTPS. O backend só precisa aceitar `POST /api/contact` e continua responsável pelo Mailtrap. Use um limite de requisições na borda se o proxy de origem compartilhar um IP entre visitantes. Os arquivos `_redirects`, `_headers` e `_routes.json` configuram as rotas, os cabeçalhos e a função aplicável.

As imagens locais são usadas por padrão. Ao configurar um bucket, siga a estrutura descrita em [Configuração](configuration.md).
