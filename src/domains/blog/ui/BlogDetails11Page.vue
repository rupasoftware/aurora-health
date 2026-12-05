<template>
  <main id="home-content" class="editorial-post">
    <article class="home-wrap editorial-post-inner">
      <header class="editorial-post-header">
        <nav class="clinic-crumbs" aria-label="Caminho de navegação">
          <RouterLink to="/">Início</RouterLink><span aria-hidden="true">/</span
          ><RouterLink to="/blog">Blog</RouterLink><span aria-hidden="true">/</span
          ><span aria-current="page">Como escolher uma especialidade</span>
        </nav>
        <h1>Como escolher uma especialidade</h1>
        <p class="home-lead">
          Compare o que cada serviço cobre, para quem é e quais outros serviços são relevantes.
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
          <h2>Compare o que cada serviço oferece</h2>
          <p>
            Utilizar o <RouterLink to="/servicos">diretório da especialidade</RouterLink> para comparar as
            breves descrições. Nesta demonstração, as inscrições abrangem consultas, serviços de laboratório e
            reabilitação.
          </p>
        </section>
        <section id="section-2">
          <h2>Leia as áreas de foco</h2>
          <p>
            Abra uma especialidade para ver as áreas de exemplo de foco e audiência. Serviços relacionados são
            úteis quando você quer entender a distinção entre duas entradas, como ortopedia e fisioterapia.
          </p>
        </section>
        <section id="section-3">
          <h2>Perguntar sobre o próprio serviço</h2>
          <p>
            Comece com a pergunta de exemplo mostrada em uma página de serviço ou escreva o seu próprio. Uma
            pergunta geral pode perguntar o que o serviço inclui ou qual página tem mais informações. Escolher
            o cuidado para um indivíduo requer aconselhamento de um profissional qualificado.
          </p>
        </section>
      </div>
    </article>
  </main>
</template>
