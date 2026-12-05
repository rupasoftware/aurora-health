<script setup>
import HomeDoctors from './HomeDoctors.vue'
import HomeReviews from './HomeReviews.vue'
import HomeGallery from './HomeGallery.vue'
</script>

<template>
  <main id="home-content">
    <section class="home-hero ref-hero">
      <div class="home-wrap ref-hero-grid" data-enter>
        <div class="ref-hero-copy">
          <p class="home-label">Clínica fictícia com várias especialidades</p>
          <h1>Atendimento especializado <span>perto de casa</span></h1>
          <p class="home-lead">Consultas, diagnósticos e fisioterapia para toda a família, em uma clínica.</p>
          <div class="home-actions">
            <RouterLink class="home-button" to="/contato#mensagem"
              ><i class="fa fa-envelope-o" aria-hidden="true"></i> Envie uma pergunta</RouterLink
            ><RouterLink class="home-text-link" to="/servicos">Explorar serviços →</RouterLink>
          </div>
          <ul class="ref-hero-services" aria-label="Tipos de cuidados">
            <li><i class="fa fa-stethoscope" aria-hidden="true"></i> Consultas</li>
            <li><i class="fa fa-flask" aria-hidden="true"></i> Diagnósticos</li>
            <li><i class="fa fa-plus-square-o" aria-hidden="true"></i> Fisioterapia</li>
          </ul>
        </div>
      </div>
      <div class="ref-hero-media">
        <img
          class="home-image"
          src="/medics/placeholders/home-landscape.png"
          alt=""
          width="960"
          height="640"
          fetchpriority="high"
        />
      </div>
    </section>
    <section class="ref-about">
      <div class="home-wrap ref-about-grid">
        <div class="ref-about-media">
          <img
            class="home-image"
            src="/medics/placeholders/home-landscape.png"
            alt=""
            width="960"
            height="640"
            loading="lazy"
          />
        </div>
        <div class="ref-about-copy">
          <p class="home-label">Sobre a Aurora Health</p>
          <h2>Uma clínica para toda a família</h2>
          <p>
            A Aurora Health é uma clínica fictícia com várias especialidades em São Paulo (SP). Conheça os
            serviços e os perfis médicos ilustrativos.
          </p>
          <ul class="ref-about-features">
            <li><i class="fa fa-users" aria-hidden="true"></i> Perfis médicos da amostra</li>
            <li><i class="fa fa-medkit" aria-hidden="true"></i> Diretório de especialidades</li>
            <li><i class="fa fa-calendar-o" aria-hidden="true"></i> Informação clínica</li>
          </ul>
          <RouterLink class="home-button" to="/sobre">Saiba mais sobre nós →</RouterLink>
        </div>
      </div>
    </section>
    <section class="ref-services">
      <div class="home-wrap ref-services-grid">
        <div>
          <p class="home-label">Nossos serviços</p>
          <h2>Cuidado integral, tudo em um só lugar</h2>
          <p>Acesse as especialidades de amostra no diretório da clínica.</p>
          <RouterLink class="home-text-link" to="/servicos">Ver todos os serviços →</RouterLink>
        </div>
        <ul class="ref-services-list">
          <li>
            <RouterLink to="/servicos/detalhes/35"
              ><i class="fa fa-headphones" aria-hidden="true"></i
              ><span
                ><strong>Otorrinolaringologia</strong
                ><small>Cuidados com o ouvido, nariz e garganta</small></span
              ><span class="ref-service-arrow" aria-hidden="true">→</span></RouterLink
            >
          </li>
          <li>
            <RouterLink to="/servicos/detalhes/36"
              ><i class="fa fa-hand-paper-o" aria-hidden="true"></i
              ><span><strong>Dermatologia</strong><small>Consultas de pele, cabelo e unhas</small></span
              ><span class="ref-service-arrow" aria-hidden="true">→</span></RouterLink
            >
          </li>
          <li>
            <RouterLink to="/servicos/detalhes/39"
              ><i class="fa fa-plus-square-o" aria-hidden="true"></i
              ><span><strong>Ortopedia</strong><small>Ossos, articulações e mobilidade</small></span
              ><span class="ref-service-arrow" aria-hidden="true">→</span></RouterLink
            >
          </li>
          <li>
            <RouterLink to="/servicos/detalhes/40"
              ><i class="fa fa-heart-o" aria-hidden="true"></i
              ><span
                ><strong>Ginecologia e Obstetrícia</strong
                ><small>Saúde das mulheres em todas as fases</small></span
              ><span class="ref-service-arrow" aria-hidden="true">→</span></RouterLink
            >
          </li>
        </ul>
        <div class="ref-service-media">
          <img
            class="home-image"
            src="/medics/placeholders/home-landscape.png"
            alt=""
            width="960"
            height="640"
            loading="lazy"
          />
        </div>
      </div>
    </section>
    <HomeDoctors />
    <HomeReviews />
    <section class="home-visit ref-visit">
      <div class="home-wrap home-visit-box">
        <div class="ref-visit-copy">
          <i class="fa fa-calendar-o" aria-hidden="true"></i>
          <div>
            <h2>Perguntas sobre a sua visita?</h2>
            <p>Encontre os dados de contato da amostra da clínica e horário de atendimento.</p>
          </div>
        </div>
        <RouterLink class="home-button ref-button-light" to="/contato#contact-details"
          >Ver horário de atendimento →</RouterLink
        >
      </div>
    </section>
    <HomeGallery />
    <section class="home-articles ref-articles">
      <div class="home-wrap ref-articles-grid">
        <div>
          <p class="home-label">Do blog</p>
          <h2>Guias e artigos clínicos</h2>
          <p>Saiba como explorar a demonstração e planejar uma visita de exemplo.</p>
        </div>
        <div class="ref-article-cards">
          <article class="home-post">
            <RouterLink
              class="home-post-link"
              to="/blog/detalhes/7"
              aria-label="Como planejar uma visita de exemplo"
            >
              <img
                class="home-image"
                src="/medics/placeholders/home-landscape.png"
                alt=""
                width="960"
                height="640"
                loading="lazy"
              />
              <div>
                <h3>Como planejar uma visita de exemplo</h3>
                <p>Verifique as horas da clínica, localização e informações de contato.</p>
                <span class="home-text-link" aria-hidden="true">Leia mais →</span>
              </div>
            </RouterLink>
          </article>
          <article class="home-post">
            <RouterLink
              class="home-post-link"
              to="/blog/detalhes/10"
              aria-label="Como navegar pelo catálogo da clínica"
            >
              <img
                class="home-image"
                src="/medics/placeholders/home-landscape.png"
                alt=""
                width="960"
                height="640"
                loading="lazy"
              />
              <div>
                <h3>Como navegar pelo catálogo da clínica</h3>
                <p>Procure serviços de exemplo e veja como eles se ligam aos perfis médicos.</p>
                <span class="home-text-link" aria-hidden="true">Leia mais →</span>
              </div>
            </RouterLink>
          </article>
          <article class="home-post">
            <RouterLink
              class="home-post-link"
              to="/blog/detalhes/11"
              aria-label="Como escolher uma especialidade"
            >
              <img
                class="home-image"
                src="/medics/placeholders/home-landscape.png"
                alt=""
                width="960"
                height="640"
                loading="lazy"
              />
              <div>
                <h3>Como escolher uma especialidade</h3>
                <p>Explore serviços relacionados e consultas de exemplo.</p>
                <span class="home-text-link" aria-hidden="true">Leia mais →</span>
              </div>
            </RouterLink>
          </article>
        </div>
      </div>
    </section>
  </main>
</template>
