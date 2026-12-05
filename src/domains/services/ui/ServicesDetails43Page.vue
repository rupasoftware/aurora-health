<template>
  <main id="home-content">
    <section class="home-hero clinic-inner-hero">
      <div class="home-wrap clinic-inner-hero-grid" data-enter>
        <div>
          <nav class="clinic-crumbs" aria-label="Caminho de navegação">
            <RouterLink to="/">Início</RouterLink><span aria-hidden="true">/</span
            ><RouterLink to="/servicos">Serviços</RouterLink><span aria-hidden="true">/</span
            ><span aria-current="page">Laboratório</span>
          </nav>
          <h1>Laboratório</h1>
          <p class="home-lead">Informações sobre coleta de amostras, solicitações de testes e resultados.</p>
          <div class="home-actions">
            <RouterLink class="home-button" to="/contato?especialidade=43#mensagem"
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
          <p class="home-label">Diagnósticos</p>
          <h2 id="service-overview">Sobre este serviço</h2>
          <p>
            Esta entrada de diretório de exemplo explica os tipos de perguntas práticas que os pacientes podem
            fazer sobre os serviços de laboratório, incluindo horas de coleta e como os resultados são
            compartilhados.
          </p>
          <h2>Principais temas</h2>
          <ul class="clinic-service-points">
            <li>
              <i class="fa fa-check-circle-o" aria-hidden="true"></i>
              <div>
                <h3>Recolha de amostras</h3>
                <p>Pergunte quais serviços de coleta estão disponíveis e onde eles acontecem.</p>
              </div>
            </li>
            <li>
              <i class="fa fa-check-circle-o" aria-hidden="true"></i>
              <div>
                <h3>Pedidos de ensaio</h3>
                <p>Confirmar se a clínica precisa de uma ordem ou encaminhamento para um teste específico.</p>
              </div>
            </li>
            <li>
              <i class="fa fa-check-circle-o" aria-hidden="true"></i>
              <div>
                <h3>Resultados e acompanhamento</h3>
                <p>Pergunte como os resultados são compartilhados e a quem contatar com perguntas.</p>
              </div>
            </li>
          </ul>
        </div>
        <aside class="clinic-service-facts" aria-labelledby="service-facts">
          <h2 id="service-facts">Serviço de relance</h2>
          <dl>
            <div>
              <dt><i class="fa fa-users" aria-hidden="true"></i> Para quem é</dt>
              <dd>Pessoas com perguntas laboratoriais ou um pedido de teste</dd>
            </div>
            <div>
              <dt><i class="fa fa-envelope-o" aria-hidden="true"></i> Perguntas para a clínica</dt>
              <dd>Confirme as horas de coleta e quaisquer instruções específicas de teste com a clínica.</dd>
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
          <RouterLink class="home-service-card" to="/servicos/detalhes/41">
            <span class="home-service-icon"><i class="fa fa-stethoscope" aria-hidden="true"></i></span>
            <h3>Medicina de Família e Diabetologia</h3>
            <p>Consultas gerais de saúde, cuidados preventivos e acompanhamento do diabetes.</p>
            <span class="home-arrow" aria-hidden="true">&rarr;</span>
          </RouterLink>
          <RouterLink class="home-service-card" to="/servicos/detalhes/37">
            <span class="home-service-icon"><i class="fa fa-heartbeat" aria-hidden="true"></i></span>
            <h3>Cardiologia</h3>
            <p>Consultas para saúde cardíaca, preocupações cardiovasculares e acompanhamento.</p>
            <span class="home-arrow" aria-hidden="true">&rarr;</span>
          </RouterLink>
          <RouterLink class="home-service-card" to="/servicos/detalhes/40">
            <span class="home-service-icon"><i class="fa fa-heart-o" aria-hidden="true"></i></span>
            <h3>Ginecologia e Obstetrícia</h3>
            <p>Saúde da mulher, ginecologia e consultas relacionadas com a gravidez.</p>
            <span class="home-arrow" aria-hidden="true">&rarr;</span>
          </RouterLink>
        </div>
      </div>
    </section>
  </main>
</template>
