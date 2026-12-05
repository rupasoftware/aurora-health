<template>
  <main id="home-content" class="editorial-post">
    <article class="home-wrap editorial-post-inner">
      <header class="editorial-post-header">
        <nav class="clinic-crumbs" aria-label="Caminho de navegação">
          <RouterLink to="/">Início</RouterLink><span aria-hidden="true">/</span
          ><RouterLink to="/blog">Blog</RouterLink><span aria-hidden="true">/</span
          ><span aria-current="page">O que esperar na demonstração</span>
        </nav>
        <h1>O que esperar na demonstração</h1>
        <p class="home-lead">
          Uma visita rápida ao site e as interações que você pode tentar com dados fictícios.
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
          <h2>Navegue nas páginas da clínica</h2>
          <p>
            Iniciar com <RouterLink to="/sobre">Sobre nós</RouterLink> para o panorama clínico, em seguida,
            explore os diretórios de especialidade e médico. Os nomes, imagens e dados de contato demonstram
            um site de exemplo.
          </p>
        </section>
        <section id="section-2">
          <h2>Tente um fluxo completo de perguntas</h2>
          <p>
            Abra um serviço, escolha o seu link de perguntas, verifique o contexto pré- selecionado e insira
            uma pergunta de exemplo. Abra o rascunho para ver o que o e-mail irá conter. Não há nenhuma
            nomeação para confirmar ou pagamento a fazer.
          </p>
        </section>
        <section id="section-3">
          <h2>Encontrar ajuda ao explorar</h2>
          <p>
            Use o rodapé para abrir o <RouterLink to="/perguntas-frequentes">FAQ</RouterLink>, Termos e
            condições ou Política de privacidade. Estas páginas explicam os limites da demonstração e a forma
            como o rascunho de email é preparado.
          </p>
        </section>
      </div>
    </article>
  </main>
</template>
