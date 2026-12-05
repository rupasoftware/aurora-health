<template>
  <main id="home-content" class="editorial-post">
    <article class="home-wrap editorial-post-inner">
      <header class="editorial-post-header">
        <nav class="clinic-crumbs" aria-label="Caminho de navegação">
          <RouterLink to="/">Início</RouterLink><span aria-hidden="true">/</span
          ><RouterLink to="/blog">Blog</RouterLink><span aria-hidden="true">/</span
          ><span aria-current="page">Como navegar pelo catálogo da clínica</span>
        </nav>
        <h1>Como navegar pelo catálogo da clínica</h1>
        <p class="home-lead">Siga as ligações entre descrições de serviço e perfis médicos fictícios.</p>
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
          <h2>Iniciar a partir de um serviço</h2>
          <p>
            A <RouterLink to="/servicos">diretório de serviços</RouterLink> Grupos de ofertas de exemplo da
            clínica por tipo. Abra um cartão para ver suas áreas de foco, para quem o serviço de exemplo é, e
            entradas relacionadas.
          </p>
        </section>
        <section id="section-2">
          <h2>Leia um perfil médico</h2>
          <p>
            Abrir o <RouterLink to="/medicos">equipe médica</RouterLink> para comparar especialidades,
            experiência de exemplo e áreas de especialização. Onde um serviço lista um médico, você pode abrir
            o perfil diretamente a partir dessa página.
          </p>
        </section>
        <section id="section-3">
          <h2>Inclua o contexto da sua pergunta</h2>
          <p>
            Use o link de perguntas em um serviço ou perfil para abrir o formulário de contato com o contexto
            relevante selecionado. Você pode revisar ou alterar essas opções antes de abrir o rascunho de
            e-mail.
          </p>
        </section>
      </div>
    </article>
  </main>
</template>
