<template>
  <main id="home-content">
    <section class="home-hero clinic-inner-hero">
      <div class="home-wrap clinic-inner-hero-grid" data-enter>
        <div>
          <nav class="clinic-crumbs" aria-label="Caminho de navegação">
            <RouterLink to="/">Início</RouterLink><span aria-hidden="true">/</span
            ><RouterLink to="/servicos">Serviços</RouterLink><span aria-hidden="true">/</span
            ><span aria-current="page">Fisioterapia</span>
          </nav>
          <h1>Fisioterapia</h1>
          <p class="home-lead">
            Avaliação dos movimentos, consultas de reabilitação e acompanhamento da mobilidade.
          </p>
          <div class="home-actions">
            <RouterLink class="home-button" to="/contato?especialidade=47#mensagem"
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
          <p class="home-label">Reabilitação</p>
          <h2 id="service-overview">Sobre este serviço</h2>
          <p>
            Este exemplo de serviço apresenta visitas de fisioterapia para pessoas que perguntam sobre
            movimento, recuperação ou como o acompanhamento de reabilitação é organizado.
          </p>
          <h2>Principais temas</h2>
          <ul class="clinic-service-points">
            <li>
              <i class="fa fa-check-circle-o" aria-hidden="true"></i>
              <div>
                <h3>Movimento e mobilidade</h3>
                <p>Pergunte sobre avaliações para o movimento diário ou mobilidade funcional.</p>
              </div>
            </li>
            <li>
              <i class="fa fa-check-circle-o" aria-hidden="true"></i>
              <div>
                <h3>Lesão e acompanhamento do procedimento</h3>
                <p>Encontre informações sobre visitas de reabilitação após uma avaliação prévia.</p>
              </div>
            </li>
            <li>
              <i class="fa fa-check-circle-o" aria-hidden="true"></i>
              <div>
                <h3>Reabilitação em curso</h3>
                <p>
                  Pergunte como são organizadas as consultas de acompanhamento e as discussões de progresso.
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
              <dd>Adultos e idosos com questões de mobilidade ou reabilitação</dd>
            </div>
            <div>
              <dt><i class="fa fa-envelope-o" aria-hidden="true"></i> Perguntas para a clínica</dt>
              <dd>
                Pergunte se deve trazer uma nota de referência ou de reabilitação e confirmar informações de
                acessibilidade.
              </dd>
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
          <RouterLink class="home-service-card" to="/servicos/detalhes/39">
            <span class="home-service-icon"><i class="fa fa-plus-square-o" aria-hidden="true"></i></span>
            <h3>Ortopedia</h3>
            <p>Consultas sobre ossos, articulações, lesões esportivas e problemas de mobilidade.</p>
            <span class="home-arrow" aria-hidden="true">&rarr;</span>
          </RouterLink>
          <RouterLink class="home-service-card" to="/servicos/detalhes/41">
            <span class="home-service-icon"><i class="fa fa-stethoscope" aria-hidden="true"></i></span>
            <h3>Medicina de Família e Diabetologia</h3>
            <p>Consultas gerais de saúde, cuidados preventivos e acompanhamento do diabetes.</p>
            <span class="home-arrow" aria-hidden="true">&rarr;</span>
          </RouterLink>
          <RouterLink class="home-service-card" to="/servicos/detalhes/42">
            <span class="home-service-icon"><i class="fa fa-medkit" aria-hidden="true"></i></span>
            <h3>Cirurgia Geral</h3>
            <p>Consultas cirúrgicas, revisão de encaminhamento e informações de acompanhamento.</p>
            <span class="home-arrow" aria-hidden="true">&rarr;</span>
          </RouterLink>
        </div>
      </div>
    </section>
  </main>
</template>
