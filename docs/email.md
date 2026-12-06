# E-mail

Configure o arquivo `.env` local ou injete as variáveis no ambiente do servidor.

| Variável | Valor |
|---|---|
| `MAILTRAP_MODE` | Use `sandbox`, também na publicação demonstrativa |
| `MAILTRAP_API_TOKEN` | Token com acesso ao Sandbox |
| `MAILTRAP_INBOX_ID` | ID numérico da caixa de testes, obrigatório no modo Sandbox |
| `CONTACT_EMAIL_FROM` | Remetente de teste, por exemplo `site@example.com` |
| `CONTACT_EMAIL_TO` | Destinatário fictício, por exemplo `recepcao@example.com` |

No Mailtrap, abra **Email Testing → Sandboxes** e selecione a caixa. Copie o ID e crie um token com acesso a ela em **Settings → API Tokens**. Após reiniciar o servidor, envie uma pergunta em `/contato` e confira a mensagem no painel. [Integração com o Sandbox](https://docs.mailtrap.io/email-sandbox/setup/sandbox-api-integration)

O template `server/mailers/templates/contact/notification.html` usa o layout e os parciais da mesma pasta. A versão em texto simples fica em `notification.txt`. Quando o visitante escolhe receber a resposta por e-mail, o endereço dele é incluído em `Reply-To`. Os modelos de confirmação ficam em `server/mailers/templates/confirmation` para uso futuro.
