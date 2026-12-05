<template>
  <main id="home-content">
    <section class="home-hero clinic-inner-hero">
      <div class="home-wrap clinic-inner-hero-grid" data-enter>
        <div>
          <nav class="clinic-crumbs" aria-label="Caminho de navegação">
            <RouterLink to="/">Início</RouterLink><span aria-hidden="true">/</span
            ><RouterLink to="/servicos">Serviços</RouterLink><span aria-hidden="true">/</span
            ><span aria-current="page">Dermatologia</span>
          </nav>
          <h1>Dermatologia</h1>
          <p class="home-lead">Consultas para preocupações de pele, cabelo, couro cabeludo e unhas.</p>
          <div class="home-actions">
            <RouterLink class="home-button" to="/contato?especialidade=36#mensagem"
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
            Este exemplo de serviço abrange as primeiras visitas e acompanhamentos para questões de pele,
            cabelo e unhas. Ele dá aos pacientes uma visão geral do que eles podem discutir com a clínica.
          </p>
          <h2>Principais temas</h2>
          <ul class="clinic-service-points">
            <li>
              <i class="fa fa-check-circle-o" aria-hidden="true"></i>
              <div>
                <h3>Perturbações da pele</h3>
                <p>Pergunte sobre consultas para alterações ou preocupações em curso envolvendo a pele.</p>
              </div>
            </li>
            <li>
              <i class="fa fa-check-circle-o" aria-hidden="true"></i>
              <div>
                <h3>Preocupações com o cabelo e couro cabeludo</h3>
                <p>Encontre informações sobre visitas focadas na saúde do cabelo ou couro cabeludo.</p>
              </div>
            </li>
            <li>
              <i class="fa fa-check-circle-o" aria-hidden="true"></i>
              <div>
                <h3>Visitas de unhas e de acompanhamento</h3>
                <p>Pergunte como a clínica lida com preocupações de unhas ou uma revisita.</p>
              </div>
            </li>
          </ul>
        </div>
        <aside class="clinic-service-facts" aria-labelledby="service-facts">
          <h2 id="service-facts">Serviço de relance</h2>
          <dl>
            <div>
              <dt><i class="fa fa-users" aria-hidden="true"></i> Para quem é</dt>
              <dd>Adolescentes e adultos</dd>
            </div>
            <div>
              <dt><i class="fa fa-envelope-o" aria-hidden="true"></i> Perguntas para a clínica</dt>
              <dd>Pergunte se relatórios anteriores ou uma lista de produtos já utilizados seriam úteis.</dd>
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
            <h3>Perfil médico 04</h3>
            <p class="clinic-summary-specialty">Dermatologia</p>
            <p class="clinic-summary-experience">9 anos de experiência</p>
            <div class="clinic-summary-details">
              <p>Áreas de atuação</p>
              <ul class="clinic-summary-tags" aria-label="Áreas de atuação">
                <li>Perturbações da pele</li>
                <li>Cabelo e couro cabeludo</li>
              </ul>
              <p class="clinic-summary-audience">
                <i class="fa fa-users" aria-hidden="true"></i> Adolescentes e adultos
              </p>
            </div>
            <RouterLink
              class="home-button"
              to="/medicos/detalhes/14"
              aria-label="Ver perfil completo do Perfil médico 04"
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
          <RouterLink class="home-service-card" to="/servicos/detalhes/41">
            <span class="home-service-icon"><i class="fa fa-stethoscope" aria-hidden="true"></i></span>
            <h3>Medicina de Família e Diabetologia</h3>
            <p>Consultas gerais de saúde, cuidados preventivos e acompanhamento do diabetes.</p>
            <span class="home-arrow" aria-hidden="true">&rarr;</span>
          </RouterLink>
          <RouterLink class="home-service-card" to="/servicos/detalhes/38">
            <span class="home-service-icon"><i class="fa fa-child" aria-hidden="true"></i></span>
            <h3>Pediatria</h3>
            <p>Consultas de rotina e acompanhamento para crianças, adolescentes e seus cuidadores.</p>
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
