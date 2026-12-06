# Arquitetura

`src/main.js` exporta a aplicação criada pelo Vite SSG. O Vue Router usa a mesma tabela para gerar o HTML e navegar após a hidratação. Médicos, serviços e artigos são expandidos a partir dos slugs explícitos dos catálogos. Os IDs internos mantêm os relacionamentos. A mesma tabela fornece os destinos dos redirecionamentos legados para Vue Router, Nginx e Cloudflare Pages. `src/app/App.vue` aplica o layout padrão e centraliza os metadados com Unhead. Cada domínio agrupa páginas, dados, componentes, seções e estilos conforme usa essas responsabilidades.

O formulário chama `POST /api/contact` pelo adaptador em `src/domains/contact/adapters/contactApi.js`. O endpoint em `server/routes/contact.routes.js` conecta o controlador, a validação, o caso de uso e o tratamento de erros. O caso de uso formata a mensagem e chama o mailer. O adaptador em `server/mailers/adapters` converte os endereços e envia pelo SDK Mailtrap.

Vite monta o mesmo endpoint durante desenvolvimento e preview. Em produção, Nginx serve os arquivos estáticos e encaminha o endpoint ao processo Node.js. O processo persiste apenas para a API. A geração estática usa apenas os catálogos e a configuração pública para renderizar as páginas.

No Cloudflare Pages, a função de contato compartilha a validação, a composição da mensagem e os templates com o Node.js. O transporte usa a API REST do Mailtrap Sandbox.
