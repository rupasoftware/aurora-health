# Personalização

- Edite os dados da clínica em `src/app/config/site.js` e o menu em `src/app/config/navigation.js`.
- Edite os textos, as perguntas e os catálogos na pasta `data` de cada domínio. Os textos compartilhados ficam em `src/shared/data/content.js`.
- Defina um slug único em minúsculas para cada novo médico, serviço ou artigo. Use hífens entre palavras e preserve o slug após publicar. Se precisar alterá-lo, mantenha o endereço anterior como redirecionamento.
- Ajuste tokens e breakpoints em `src/shared/styles/abstracts`. `src/shared/styles/main.scss` carrega os estilos globais. Componentes e domínios também têm estilos próprios.
- As imagens locais ficam em `public/images`. As fontes servidas localmente ficam em `public/fonts`. O CSS do tema fica em `public/legacy/medics` e as bibliotecas CSS em `public/vendors`.
- Para editar o e-mail, consulte [E-mail](email.md).
