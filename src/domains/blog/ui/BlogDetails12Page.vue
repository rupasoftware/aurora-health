<template>
  <main id="home-content" class="editorial-post">
    <article class="home-wrap editorial-post-inner">
      <header class="editorial-post-header">
        <nav class="clinic-crumbs" aria-label="Caminho de navegação">
          <RouterLink to="/">Início</RouterLink><span aria-hidden="true">/</span
          ><RouterLink to="/blog">Blog</RouterLink><span aria-hidden="true">/</span
          ><span aria-current="page">Como usar o formulário de contato</span>
        </nav>
        <h1>Como usar o formulário de contato</h1>
        <p class="home-lead">
          Escolha um tópico, adicione contexto opcional e reveja o rascunho em seu aplicativo de e-mail.
        </p>
        <p class="editorial-post-byline">Por Aurora Health</p>
      </header>
      <img
        class="editorial-post-cover"
        src="/medics/placeholders/home-landscape.png"
        alt=""
        width="960"
        height="640"
        fetchpriority="high"
      />
      <div class="editorial-guide-copy">
        <section id="section-1">
          <h2>Escolha um método de resposta</h2>
          <p>
            Abrir o <RouterLink to="/contato#mensagem">Formulário de contato</RouterLink> e selecione e-mail
            ou telefone. O formulário mostra o campo relevante para o seu método escolhido. Use detalhes de
            contato fictícios ao testar.
          </p>
        </section>
        <section id="section-2">
          <h2>Escolha um tópico e adicione contexto</h2>
          <p>
            Selecione um tópico como Serviços ou horário de atendimento. Escolha uma especialidade ou médico
            se ajudar a explicar a pergunta. Mantenha sua mensagem geral e deixe de fora registros médicos ou
            outras informações pessoais.
          </p>
        </section>
        <section id="section-3">
          <h2>Reveja o rascunho de e-mail</h2>
          <p>
            Seleccionar <strong>Abrir rascunho de e-mail</strong> e reveja o assunto e o corpo no seu
            aplicativo de e-mail. O destino é um endereço de exemplo. Você pode fechar o rascunho após o
            teste. Leia o <RouterLink to="/politica-de-privacidade">Política de privacidade</RouterLink> para
            mais detalhes.
          </p>
        </section>
      </div>
    </article>
  </main>
</template>
