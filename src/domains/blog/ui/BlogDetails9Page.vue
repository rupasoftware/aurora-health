<template>
  <main id="home-content" class="editorial-post">
    <article class="home-wrap editorial-post-inner">
      <header class="editorial-post-header">
        <nav class="clinic-crumbs" aria-label="Caminho de navegação">
          <RouterLink to="/">Início</RouterLink><span aria-hidden="true">/</span
          ><RouterLink to="/blog">Blog</RouterLink><span aria-hidden="true">/</span
          ><span aria-current="page">Onde encontrar informações sobre a clínica</span>
        </nav>
        <h1>Onde encontrar informações sobre a clínica</h1>
        <p class="home-lead">
          Vá direto para o horário de atendimento, detalhes de contato ou uma resposta útil no FAQ.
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
          <h2>Comece com a página que corresponde à sua pergunta</h2>
          <p>
            Utilização <RouterLink to="/contato">Contato</RouterLink> para as horas de exemplo e a
            localização, <RouterLink to="/servicos">Serviços</RouterLink> para o diretório de especialidade e
            <RouterLink to="/medicos">Médicos</RouterLink> por exemplo, perfis.
          </p>
        </section>
        <section id="section-2">
          <h2>Usar a Ajuda para perguntas comuns</h2>
          <p>
            O rodapé liga-se ao <RouterLink to="/perguntas-frequentes">FAQ</RouterLink>, que abrange detalhes
            de visita, pagamentos e como o rascunho de email funciona. Cada questão se expande
            independentemente para que você possa verificar a lista primeiro.
          </p>
        </section>
        <section id="section-3">
          <h2>Enviar um inquérito focado</h2>
          <p>
            Se faltar a resposta, selecione o tópico mais próximo no formulário de contato e faça uma pergunta
            clara. Por exemplo, “Onde posso ler sobre o serviço de fisioterapia?”
          </p>
        </section>
      </div>
    </article>
  </main>
</template>
