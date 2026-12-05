<template>
  <main id="home-content">
    <section class="home-hero clinic-inner-hero">
      <div class="home-wrap clinic-inner-hero-grid" data-enter>
        <div>
          <nav class="clinic-crumbs" aria-label="Caminho de navegação">
            <RouterLink to="/">Início</RouterLink><span aria-hidden="true">/</span
            ><RouterLink to="/servicos">Serviços</RouterLink><span aria-hidden="true">/</span
            ><span aria-current="page">Medicina de Família e Diabetologia</span>
          </nav>
          <h1>Medicina de Família e Diabetologia</h1>
          <p class="home-lead">
            Consultas gerais de saúde, cuidados preventivos e acompanhamento do diabetes.
          </p>
          <div class="home-actions">
            <RouterLink class="home-button" to="/contato?especialidade=41#mensagem"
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
          <p class="home-label">Atenção primária</p>
          <h2 id="service-overview">Sobre este serviço</h2>
          <p>
            Este exemplo de serviço é um ponto de partida para perguntas gerais de saúde do adulto e
            coordenação com outras especialidades. Também ilustra como o acompanhamento contínuo do diabetes
            pode aparecer em um diretório clínico.
          </p>
          <h2>Principais temas</h2>
          <ul class="clinic-service-points">
            <li>
              <i class="fa fa-check-circle-o" aria-hidden="true"></i>
              <div>
                <h3>Consultas gerais de saúde</h3>
                <p>Discuta preocupações comuns de saúde e perguntas sobre o acompanhamento.</p>
              </div>
            </li>
            <li>
              <i class="fa fa-check-circle-o" aria-hidden="true"></i>
              <div>
                <h3>Cuidados preventivos</h3>
                <p>Pergunte sobre consultas de rotina e quais serviços preventivos a clínica oferece.</p>
              </div>
            </li>
            <li>
              <i class="fa fa-check-circle-o" aria-hidden="true"></i>
              <div>
                <h3>Acompanhamento da diabetes</h3>
                <p>
                  Apresentar perguntas sobre o acompanhamento existente ou sobre as modalidades de
                  acompanhamento em curso.
                </p>
              </div>
            </li>
          </ul>
        </div>
        <aside class="clinic-service-facts" aria-labelledby="service-facts">
          <h2 id="service-facts">Serviço de relance</h2>
          <dl>
            <div>
              <dt><i class="fa fa-users" aria-hidden="true"></i> Para quem é</dt>
              <dd>Adultos e idosos</dd>
            </div>
            <div>
              <dt><i class="fa fa-envelope-o" aria-hidden="true"></i> Perguntas para a clínica</dt>
              <dd>
                Pergunte quais informações são úteis para uma visita inicial ou um acompanhamento para uma
                preocupação existente.
              </dd>
            </div>
          </dl>
          <p>As informações de serviço são ilustrativas.</p>
        </aside>
      </div>
    </section>
    <section class="home-services clinic-directory-list">
      <div class="home-wrap">
        <div class="home-section-intro">
          <p class="home-label">A nossa equipe</p>
          <h2>Amostrar médicos nesta especialidade</h2>
        </div>
        <div class="home-grid home-grid-four">
          <article class="home-doctor-card clinic-doctor-summary">
            <img
              class="home-portrait"
              src="/medics/placeholders/home-portrait.png"
              alt=""
              width="384"
              height="384"
              loading="lazy"
            />
            <h3>Perfil médico 03</h3>
            <p class="clinic-summary-specialty">Atenção Primária</p>
            <p class="clinic-summary-experience">10 anos de experiência</p>
            <div class="clinic-summary-details">
              <p>Áreas de atuação</p>
              <ul class="clinic-summary-tags" aria-label="Áreas de atuação">
                <li>Saúde em geral</li>
                <li>Acompanhamento da diabetes</li>
              </ul>
              <p class="clinic-summary-audience">
                <i class="fa fa-users" aria-hidden="true"></i> Adultos e idosos
              </p>
            </div>
            <RouterLink
              class="home-button"
              to="/medicos/detalhes/13"
              aria-label="Ver perfil completo do Perfil médico 03"
              >Ver perfil completo <span aria-hidden="true">&rarr;</span></RouterLink
            >
          </article>
        </div>
        <p class="clinic-summary-note">As informações desta demonstração são fictícias.</p>
      </div>
    </section>
    <section class="clinic-directory-related">
      <div class="home-wrap">
        <div class="home-section-intro"><h2>Serviços conexos</h2></div>
        <div class="home-grid clinic-service-grid">
          <RouterLink class="home-service-card" to="/servicos/detalhes/37">
            <span class="home-service-icon"><i class="fa fa-heartbeat" aria-hidden="true"></i></span>
            <h3>Cardiologia</h3>
            <p>Consultas para saúde cardíaca, preocupações cardiovasculares e acompanhamento.</p>
            <span class="home-arrow" aria-hidden="true">&rarr;</span>
          </RouterLink>
          <RouterLink class="home-service-card" to="/servicos/detalhes/43">
            <span class="home-service-icon"><i class="fa fa-flask" aria-hidden="true"></i></span>
            <h3>Laboratório</h3>
            <p>Informações sobre coleta de amostras, solicitações de testes e resultados.</p>
            <span class="home-arrow" aria-hidden="true">&rarr;</span>
          </RouterLink>
          <RouterLink class="home-service-card" to="/servicos/detalhes/38">
            <span class="home-service-icon"><i class="fa fa-child" aria-hidden="true"></i></span>
            <h3>Pediatria</h3>
            <p>Consultas de rotina e acompanhamento para crianças, adolescentes e seus cuidadores.</p>
            <span class="home-arrow" aria-hidden="true">&rarr;</span>
          </RouterLink>
        </div>
      </div>
    </section>
  </main>
</template>
