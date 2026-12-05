<template>
  <main id="home-content">
    <section class="home-hero clinic-inner-hero">
      <div class="home-wrap clinic-inner-hero-grid" data-enter>
        <div>
          <nav class="clinic-crumbs" aria-label="Caminho de navegação">
            <RouterLink to="/">Início</RouterLink><span aria-hidden="true">/</span
            ><RouterLink to="/servicos">Serviços</RouterLink><span aria-hidden="true">/</span
            ><span aria-current="page">Ortopedia</span>
          </nav>
          <h1>Ortopedia</h1>
          <p class="home-lead">
            Consultas sobre ossos, articulações, lesões esportivas e problemas de mobilidade.
          </p>
          <div class="home-actions">
            <RouterLink class="home-button" to="/contato?especialidade=39#mensagem"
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
            Este exemplo mostra como uma consulta ortopédica pode ajudar a organizar questões sobre
            mobilidade, problemas nas articulações, acompanhamento de lesões e avaliações anteriores.
          </p>
          <h2>Principais temas</h2>
          <ul class="clinic-service-points">
            <li>
              <i class="fa fa-check-circle-o" aria-hidden="true"></i>
              <div>
                <h3>Consultas sobre articulações e mobilidade</h3>
                <p>Discuta questões sobre movimento, rigidez ou problemas nas articulações.</p>
              </div>
            </li>
            <li>
              <i class="fa fa-check-circle-o" aria-hidden="true"></i>
              <div>
                <h3>Acompanhamento das lesões esportivas</h3>
                <p>Pergunte sobre visitas para uma lesão esportiva existente ou discussão de recuperação.</p>
              </div>
            </li>
            <li>
              <i class="fa fa-check-circle-o" aria-hidden="true"></i>
              <div>
                <h3>Acompanhamento da fratura e da coluna vertebral</h3>
                <p>
                  Encontre informações sobre consultas para avaliações prévias de fratura ou coluna vertebral.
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
                Pergunte se deve trazer documentos de imagem ou de referência e onde entrar se precisar de
                acesso acessível.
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
            <h3>Perfil médico 01</h3>
            <p class="clinic-summary-specialty">Ortopedia</p>
            <p class="clinic-summary-experience">12 anos de experiência</p>
            <div class="clinic-summary-details">
              <p>Áreas de atuação</p>
              <ul class="clinic-summary-tags" aria-label="Áreas de atuação">
                <li>Dor nas articulações</li>
                <li>Lesões esportivas</li>
              </ul>
              <p class="clinic-summary-audience">
                <i class="fa fa-users" aria-hidden="true"></i> Adultos e idosos
              </p>
            </div>
            <RouterLink
              class="home-button"
              to="/medicos/detalhes/11"
              aria-label="Ver perfil completo do Perfil médico 01"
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
          <RouterLink class="home-service-card" to="/servicos/detalhes/47">
            <span class="home-service-icon"><i class="fa fa-wheelchair" aria-hidden="true"></i></span>
            <h3>Fisioterapia</h3>
            <p>Avaliação dos movimentos, consultas de reabilitação e acompanhamento da mobilidade.</p>
            <span class="home-arrow" aria-hidden="true">&rarr;</span>
          </RouterLink>
          <RouterLink class="home-service-card" to="/servicos/detalhes/42">
            <span class="home-service-icon"><i class="fa fa-medkit" aria-hidden="true"></i></span>
            <h3>Cirurgia Geral</h3>
            <p>Consultas cirúrgicas, revisão de encaminhamento e informações de acompanhamento.</p>
            <span class="home-arrow" aria-hidden="true">&rarr;</span>
          </RouterLink>
          <RouterLink class="home-service-card" to="/servicos/detalhes/41">
            <span class="home-service-icon"><i class="fa fa-stethoscope" aria-hidden="true"></i></span>
            <h3>Medicina de Família e Diabetologia</h3>
            <p>Consultas gerais de saúde, cuidados preventivos e acompanhamento do diabetes.</p>
            <span class="home-arrow" aria-hidden="true">&rarr;</span>
          </RouterLink>
        </div>
      </div>
    </section>
  </main>
</template>
