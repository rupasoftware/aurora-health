<template>
  <main id="home-content">
    <section class="home-hero clinic-inner-hero editorial-blog-hero">
      <div class="home-wrap clinic-inner-hero-grid" data-enter>
        <div>
          <nav class="clinic-crumbs" aria-label="Caminho de navegação">
            <RouterLink to="/">Início</RouterLink><span aria-hidden="true">/</span
            ><span aria-current="page">Blog da clínica</span>
          </nav>
          <h1>Blog da clínica</h1>
          <p class="home-lead">
            Guias práticos para encontrar informações clínicas, comparar especialidades e enviar um inquérito
            geral.
          </p>
        </div>
      </div>
    </section>
    <div class="home-articles editorial-blog-list" id="article-list">
      <div class="home-wrap">
        <section class="editorial-blog-group" id="visit-contact" aria-labelledby="visit-contact-title">
          <h2 id="visit-contact-title">Visita e contato</h2>
          <div class="home-grid home-grid-three editorial-article-grid">
            <article class="home-post editorial-article-card">
              <RouterLink class="home-post-link" to="/blog/detalhes/7" aria-labelledby="guide-7-title">
                <img
                  class="home-image"
                  src="/medics/placeholders/home-landscape.png"
                  alt=""
                  width="960"
                  height="640"
                  loading="lazy"
                />
                <div>
                  <h3 id="guide-7-title">Como planejar uma visita de exemplo</h3>
                  <p>
                    Use uma lista de verificação curta para encontrar detalhes práticos e escreva uma pergunta
                    clara antes de uma visita.
                  </p>
                  <span class="home-text-link" aria-hidden="true">Guia de leitura →</span>
                </div>
              </RouterLink>
            </article>
            <article class="home-post editorial-article-card">
              <RouterLink class="home-post-link" to="/blog/detalhes/9" aria-labelledby="guide-9-title">
                <img
                  class="home-image"
                  src="/medics/placeholders/home-landscape.png"
                  alt=""
                  width="960"
                  height="640"
                  loading="lazy"
                />
                <div>
                  <h3 id="guide-9-title">Onde encontrar informações sobre a clínica</h3>
                  <p>
                    Vá direto para o horário de atendimento, detalhes de contato ou uma resposta útil no FAQ.
                  </p>
                  <span class="home-text-link" aria-hidden="true">Guia de leitura →</span>
                </div>
              </RouterLink>
            </article>
            <article class="home-post editorial-article-card">
              <RouterLink class="home-post-link" to="/blog/detalhes/12" aria-labelledby="guide-12-title">
                <img
                  class="home-image"
                  src="/medics/placeholders/home-landscape.png"
                  alt=""
                  width="960"
                  height="640"
                  loading="lazy"
                />
                <div>
                  <h3 id="guide-12-title">Como usar o formulário de contato</h3>
                  <p>
                    Escolha um tópico, adicione contexto opcional e reveja o rascunho em seu aplicativo de
                    e-mail.
                  </p>
                  <span class="home-text-link" aria-hidden="true">Guia de leitura →</span>
                </div>
              </RouterLink>
            </article>
          </div>
        </section>
        <section class="editorial-blog-group" id="services-doctors" aria-labelledby="services-doctors-title">
          <h2 id="services-doctors-title">Conheça os serviços e os perfis médicos</h2>
          <div class="home-grid home-grid-three editorial-article-grid">
            <article class="home-post editorial-article-card">
              <RouterLink class="home-post-link" to="/blog/detalhes/10" aria-labelledby="guide-10-title">
                <img
                  class="home-image"
                  src="/medics/placeholders/home-landscape.png"
                  alt=""
                  width="960"
                  height="640"
                  loading="lazy"
                />
                <div>
                  <h3 id="guide-10-title">Como navegar pelo catálogo da clínica</h3>
                  <p>Siga as ligações entre descrições de serviço e perfis médicos fictícios.</p>
                  <span class="home-text-link" aria-hidden="true">Guia de leitura →</span>
                </div>
              </RouterLink>
            </article>
            <article class="home-post editorial-article-card">
              <RouterLink class="home-post-link" to="/blog/detalhes/11" aria-labelledby="guide-11-title">
                <img
                  class="home-image"
                  src="/medics/placeholders/home-landscape.png"
                  alt=""
                  width="960"
                  height="640"
                  loading="lazy"
                />
                <div>
                  <h3 id="guide-11-title">Como escolher uma especialidade</h3>
                  <p>Compare o que cada serviço cobre, para quem é e quais outros serviços são relevantes.</p>
                  <span class="home-text-link" aria-hidden="true">Guia de leitura →</span>
                </div>
              </RouterLink>
            </article>
            <article class="home-post editorial-article-card">
              <RouterLink class="home-post-link" to="/blog/detalhes/14" aria-labelledby="guide-14-title">
                <img
                  class="home-image"
                  src="/medics/placeholders/home-landscape.png"
                  alt=""
                  width="960"
                  height="640"
                  loading="lazy"
                />
                <div>
                  <h3 id="guide-14-title">O que esperar na demonstração</h3>
                  <p>Uma visita rápida ao site e as interações que você pode tentar com dados fictícios.</p>
                  <span class="home-text-link" aria-hidden="true">Guia de leitura →</span>
                </div>
              </RouterLink>
            </article>
          </div>
        </section>
      </div>
    </div>
  </main>
</template>
