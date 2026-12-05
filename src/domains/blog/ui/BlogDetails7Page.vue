<template>
  <main id="home-content" class="editorial-post">
    <article class="home-wrap editorial-post-inner">
      <header class="editorial-post-header">
        <nav class="clinic-crumbs" aria-label="Caminho de navegação">
          <RouterLink to="/">Início</RouterLink><span aria-hidden="true">/</span
          ><RouterLink to="/blog">Blog</RouterLink><span aria-hidden="true">/</span
          ><span aria-current="page">Como planejar uma visita de exemplo</span>
        </nav>
        <h1>Como planejar uma visita de exemplo</h1>
        <p class="home-lead">
          Use uma lista de verificação curta para encontrar detalhes práticos e escreva uma pergunta clara
          antes de uma visita.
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
          <h2>Encontre os detalhes práticos</h2>
          <p>
            A <RouterLink to="/contato">Página de contato</RouterLink> traz o endereço de exemplo, horas e
            e-mail juntos. Nesta demonstração, esses detalhes são fictícios. Se você estiver planejando uma
            visita real, confirme a localização e as horas diretamente com o seu provedor.
          </p>
        </section>
        <section id="section-2">
          <h2>Faça uma lista de verificação curta</h2>
          <p>
            Escreva o que você precisa para confirmar, como qual entrada para usar, se o local é acessível, ou
            que documentos uma clínica espera. Coloque a pergunta que você mais precisa respondida primeiro.
          </p>
        </section>
        <section id="section-3">
          <h2>Faça perguntas gerais por e-mail</h2>
          <p>
            Para a demonstração, tente uma pergunta como “Onde posso encontrar o horário de atendimento?” Use
            as informações de contato de amostra e deixe de fora os detalhes médicos ou de identificação. O
            formulário abre um rascunho em seu aplicativo de e-mail.
          </p>
        </section>
      </div>
    </article>
  </main>
</template>
