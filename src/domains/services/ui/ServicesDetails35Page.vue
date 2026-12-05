<template>
  <main id="home-content">
    <section class="home-hero clinic-inner-hero">
      <div class="home-wrap clinic-inner-hero-grid" data-enter>
        <div>
          <nav class="clinic-crumbs" aria-label="Caminho de navegação">
            <RouterLink to="/">Início</RouterLink><span aria-hidden="true">/</span
            ><RouterLink to="/servicos">Serviços</RouterLink><span aria-hidden="true">/</span
            ><span aria-current="page">Otorrinolaringologia</span>
          </nav>
          <h1>Otorrinolaringologia</h1>
          <p class="home-lead">
            Consultas para o ouvido, nariz, garganta e preocupações auditivas relacionadas.
          </p>
          <div class="home-actions">
            <RouterLink class="home-button" to="/contato?especialidade=35#mensagem"
              ><i class="fa fa-envelope-o" aria-hidden="true"></i> Envie uma pergunta
              <span aria-hidden="true">&rarr;</span></RouterLink
            >
          </div>
        </div>
      </div>
    </section>
    <section class="clinic-service-content" aria-labelledby="service-overview">
      <div class="home-wrap clinic-service-content-grid">
        <div class="clinic-service-overview">
          <p class="home-label">Atendimento especializado</p>
          <h2 id="service-overview">Sobre este serviço</h2>
          <p>
            Este exemplo de serviços agrupa as preocupações de orelha, nariz e garganta em um lugar. Os
            visitantes podem ver que tipos de perguntas a especialidade cobre antes de entrar em contato com a
            clínica.
          </p>
          <h2>Principais temas</h2>
          <ul class="clinic-service-points">
            <li>
              <i class="fa fa-check-circle-o" aria-hidden="true"></i>
              <div>
                <h3>Preocupações com o ouvido e audição</h3>
                <p>
                  Perguntar sobre consultas relacionadas ao desconforto auditivo, alterações auditivas ou
                  acompanhamento.
                </p>
              </div>
            </li>
            <li>
              <i class="fa fa-check-circle-o" aria-hidden="true"></i>
              <div>
                <h3>Preocupações nasais e sinusais</h3>
                <p>Encontre informações sobre visitas para problemas nasais ou sinusais em curso.</p>
              </div>
            </li>
            <li>
              <i class="fa fa-check-circle-o" aria-hidden="true"></i>
              <div>
                <h3>Preocupações com a garganta e com a voz</h3>
                <p>Pergunte quais tipos de consulta cobrem as preocupações de garganta, deglutição ou voz.</p>
              </div>
            </li>
          </ul>
        </div>
        <aside class="clinic-service-facts" aria-labelledby="service-facts">
          <h2 id="service-facts">Serviço de relance</h2>
          <dl>
            <div>
              <dt><i class="fa fa-users" aria-hidden="true"></i> Para quem é</dt>
              <dd>Crianças e adultos</dd>
            </div>
            <div>
              <dt><i class="fa fa-envelope-o" aria-hidden="true"></i> Perguntas para a clínica</dt>
              <dd>Pergunte quais faixas etárias e tipos de Otorrinolaringologia visitam a clínica.</dd>
            </div>
          </dl>
          <p>As informações de serviço são ilustrativas.</p>
        </aside>
      </div>
    </section>
    <section class="clinic-directory-related">
      <div class="home-wrap">
        <div class="home-section-intro"><h2>Serviços conexos</h2></div>
        <div class="home-grid clinic-service-grid">
          <RouterLink class="home-service-card" to="/servicos/detalhes/38">
            <span class="home-service-icon"><i class="fa fa-child" aria-hidden="true"></i></span>
            <h3>Pediatria</h3>
            <p>Consultas de rotina e acompanhamento para crianças, adolescentes e seus cuidadores.</p>
            <span class="home-arrow" aria-hidden="true">&rarr;</span>
          </RouterLink>
          <RouterLink class="home-service-card" to="/servicos/detalhes/41">
            <span class="home-service-icon"><i class="fa fa-stethoscope" aria-hidden="true"></i></span>
            <h3>Medicina de Família e Diabetologia</h3>
            <p>Consultas gerais de saúde, cuidados preventivos e acompanhamento do diabetes.</p>
            <span class="home-arrow" aria-hidden="true">&rarr;</span>
          </RouterLink>
          <RouterLink class="home-service-card" to="/servicos/detalhes/43">
            <span class="home-service-icon"><i class="fa fa-flask" aria-hidden="true"></i></span>
            <h3>Laboratório</h3>
            <p>Informações sobre coleta de amostras, solicitações de testes e resultados.</p>
            <span class="home-arrow" aria-hidden="true">&rarr;</span>
          </RouterLink>
        </div>
      </div>
    </section>
  </main>
</template>
