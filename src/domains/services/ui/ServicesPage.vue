<template>
  <main id="home-content">
    <section class="home-hero clinic-inner-hero">
      <div class="home-wrap clinic-inner-hero-grid" data-enter>
        <div>
          <nav class="clinic-crumbs" aria-label="Caminho de navegação">
            <RouterLink to="/">Início</RouterLink><span aria-hidden="true">/</span
            ><span aria-current="page">Serviços</span>
          </nav>
          <h1>Nossos serviços</h1>
          <p class="home-lead">
            Explore as especialidades exemplo da clínica, diagnósticos e serviços de reabilitação.
          </p>
        </div>
      </div>
    </section>
    <section class="home-services clinic-directory-list" id="directory-list">
      <div class="home-wrap">
        <div class="home-section-intro">
          <h2>Navegar nas especialidades</h2>
          <p>Veja o que cada serviço cobre e encontre a página certa para sua pergunta.</p>
        </div>
        <div class="home-grid clinic-service-grid">
          <RouterLink class="home-service-card clinic-service-rich-card" to="/servicos/detalhes/37">
            <div class="clinic-service-card-heading">
              <span class="home-service-icon"><i class="fa fa-heartbeat" aria-hidden="true"></i></span
              ><span>Atendimento especializado</span>
            </div>
            <h3>Cardiologia</h3>
            <p>Consultas para saúde cardíaca, preocupações cardiovasculares e acompanhamento.</p>
            <span class="clinic-service-card-action"
              >Explorar o serviço <span aria-hidden="true">&rarr;</span></span
            >
          </RouterLink>
          <RouterLink class="home-service-card clinic-service-rich-card" to="/servicos/detalhes/38">
            <div class="clinic-service-card-heading">
              <span class="home-service-icon"><i class="fa fa-child" aria-hidden="true"></i></span
              ><span>Atendimento especializado</span>
            </div>
            <h3>Pediatria</h3>
            <p>Consultas de rotina e acompanhamento para crianças, adolescentes e seus cuidadores.</p>
            <span class="clinic-service-card-action"
              >Explorar o serviço <span aria-hidden="true">&rarr;</span></span
            >
          </RouterLink>
          <RouterLink class="home-service-card clinic-service-rich-card" to="/servicos/detalhes/35">
            <div class="clinic-service-card-heading">
              <span class="home-service-icon"><i class="fa fa-headphones" aria-hidden="true"></i></span
              ><span>Atendimento especializado</span>
            </div>
            <h3>Otorrinolaringologia</h3>
            <p>Consultas para o ouvido, nariz, garganta e preocupações auditivas relacionadas.</p>
            <span class="clinic-service-card-action"
              >Explorar o serviço <span aria-hidden="true">&rarr;</span></span
            >
          </RouterLink>
          <RouterLink class="home-service-card clinic-service-rich-card" to="/servicos/detalhes/36">
            <div class="clinic-service-card-heading">
              <span class="home-service-icon"><i class="fa fa-hand-paper-o" aria-hidden="true"></i></span
              ><span>Atendimento especializado</span>
            </div>
            <h3>Dermatologia</h3>
            <p>Consultas para preocupações de pele, cabelo, couro cabeludo e unhas.</p>
            <span class="clinic-service-card-action"
              >Explorar o serviço <span aria-hidden="true">&rarr;</span></span
            >
          </RouterLink>
          <RouterLink class="home-service-card clinic-service-rich-card" to="/servicos/detalhes/39">
            <div class="clinic-service-card-heading">
              <span class="home-service-icon"><i class="fa fa-plus-square-o" aria-hidden="true"></i></span
              ><span>Atendimento especializado</span>
            </div>
            <h3>Ortopedia</h3>
            <p>Consultas sobre ossos, articulações, lesões esportivas e problemas de mobilidade.</p>
            <span class="clinic-service-card-action"
              >Explorar o serviço <span aria-hidden="true">&rarr;</span></span
            >
          </RouterLink>
          <RouterLink class="home-service-card clinic-service-rich-card" to="/servicos/detalhes/40">
            <div class="clinic-service-card-heading">
              <span class="home-service-icon"><i class="fa fa-heart-o" aria-hidden="true"></i></span
              ><span>Atendimento especializado</span>
            </div>
            <h3>Ginecologia e Obstetrícia</h3>
            <p>Saúde da mulher, ginecologia e consultas relacionadas com a gravidez.</p>
            <span class="clinic-service-card-action"
              >Explorar o serviço <span aria-hidden="true">&rarr;</span></span
            >
          </RouterLink>
          <RouterLink class="home-service-card clinic-service-rich-card" to="/servicos/detalhes/41">
            <div class="clinic-service-card-heading">
              <span class="home-service-icon"><i class="fa fa-stethoscope" aria-hidden="true"></i></span
              ><span>Atenção primária</span>
            </div>
            <h3>Medicina de Família e Diabetologia</h3>
            <p>Consultas gerais de saúde, cuidados preventivos e acompanhamento do diabetes.</p>
            <span class="clinic-service-card-action"
              >Explorar o serviço <span aria-hidden="true">&rarr;</span></span
            >
          </RouterLink>
          <RouterLink class="home-service-card clinic-service-rich-card" to="/servicos/detalhes/42">
            <div class="clinic-service-card-heading">
              <span class="home-service-icon"><i class="fa fa-medkit" aria-hidden="true"></i></span
              ><span>Atendimento especializado</span>
            </div>
            <h3>Cirurgia Geral</h3>
            <p>Consultas cirúrgicas, revisão de encaminhamento e informações de acompanhamento.</p>
            <span class="clinic-service-card-action"
              >Explorar o serviço <span aria-hidden="true">&rarr;</span></span
            >
          </RouterLink>
          <RouterLink class="home-service-card clinic-service-rich-card" to="/servicos/detalhes/43">
            <div class="clinic-service-card-heading">
              <span class="home-service-icon"><i class="fa fa-flask" aria-hidden="true"></i></span
              ><span>Diagnósticos</span>
            </div>
            <h3>Laboratório</h3>
            <p>Informações sobre coleta de amostras, solicitações de testes e resultados.</p>
            <span class="clinic-service-card-action"
              >Explorar o serviço <span aria-hidden="true">&rarr;</span></span
            >
          </RouterLink>
          <RouterLink class="home-service-card clinic-service-rich-card" to="/servicos/detalhes/46">
            <div class="clinic-service-card-heading">
              <span class="home-service-icon"><i class="fa fa-comments-o" aria-hidden="true"></i></span
              ><span>Atendimento especializado</span>
            </div>
            <h3>Psiquiatria e Neuropsiquiatria</h3>
            <p>Consultas de saúde mental e informações de acompanhamento.</p>
            <span class="clinic-service-card-action"
              >Explorar o serviço <span aria-hidden="true">&rarr;</span></span
            >
          </RouterLink>
          <RouterLink class="home-service-card clinic-service-rich-card" to="/servicos/detalhes/47">
            <div class="clinic-service-card-heading">
              <span class="home-service-icon"><i class="fa fa-wheelchair" aria-hidden="true"></i></span
              ><span>Reabilitação</span>
            </div>
            <h3>Fisioterapia</h3>
            <p>Avaliação dos movimentos, consultas de reabilitação e acompanhamento da mobilidade.</p>
            <span class="clinic-service-card-action"
              >Explorar o serviço <span aria-hidden="true">&rarr;</span></span
            >
          </RouterLink>
        </div>
      </div>
    </section>
  </main>
</template>
