# Publicação

Configure a [origem pública](configuration.md) para o build e execute `docker compose up -d --build --wait`. O serviço `app` serve o HTML estático por Nginx e encaminha `/api/contact` para `contact-api`. Configure HTTPS no proxy público e injete as [variáveis de e-mail](email.md) no ambiente do Compose.

O Compose configura `CONTACT_RATE_LIMIT_AT_PROXY=1` porque o Nginx já limita requisições ao endpoint. O processo Node aplica o limite por endereço IP quando executado diretamente. Ao publicar com outro proxy, configure a limitação no proxy antes de delegar essa função a ele.

Para hospedagem separada, sirva `dist/` com URLs sem extensão resolvidas para `$uri.html`, aplique os redirecionamentos legados e configure `404.html` como página de erro com status 404. Encaminhe `/api/contact` ao processo `node server/index.js`, na porta 3000. Use `node --env-file=.env server/index.js` para carregar as variáveis locais.

## Cloudflare Pages

Configure o projeto Git com o comando de build `npm run build` e a saída `dist`. O Pages lê a versão do Node.js em `.node-version` antes de instalar as dependências. Se o painel já tiver uma variável `NODE_VERSION`, mantenha-a alinhada ao arquivo em Production e Preview. Configure `VITE_SITE_URL` com a origem HTTPS de produção. O build gera o HTML, `404.html` e os redirecionamentos 301. Os arquivos `_headers` e `_routes.json` aplicam os cabeçalhos e limitam a execução da função ao endpoint `/api/contact`.

Em **Settings → Variables and Secrets**, configure `MAILTRAP_API_TOKEN`, `MAILTRAP_INBOX_ID`, `CONTACT_EMAIL_FROM` e `CONTACT_EMAIL_TO` como Secrets no ambiente aplicável. Use uma caixa Sandbox e endereços fictícios em `example.com`. A função envia diretamente ao endpoint Sandbox via HTTPS. A configuração de Preview pode ficar sem credenciais para retornar HTTP 503. [Secrets no Pages](https://developers.cloudflare.com/pages/functions/bindings/#secrets) · [API do Mailtrap Sandbox](https://docs.mailtrap.io/email-sandbox/setup/sandbox-api-integration)

Para validar localmente, rode `npm run build` e `npx wrangler@4.171.0 pages dev dist`. Para testar entrega, coloque as mesmas variáveis em `.dev.vars` na raiz, fora do Git. Confira o POST com dados fictícios, uma rota nova, um caminho antigo com status 301 e um slug inexistente com status 404.

A função rejeita origens de navegador externas e corpos inválidos. Ela permite até cinco requisições por IP por minuto e 20 tentativas de envio por hora por instância. Como as instâncias do Pages não compartilham esses contadores, configure também uma regra de limitação para POST no caminho `/api/contact` no domínio público e acompanhe a cota do Sandbox.

As imagens locais são usadas por padrão. Ao configurar um bucket, siga a estrutura descrita em [Configuração](configuration.md).
