<script setup>
import InnerPageHeader from '../../../shared/ui/PageHeader.vue'

defineOptions({ name: 'AboutPage' })
</script>

<template>
  <main id="home-content">
    <InnerPageHeader
      title="Sobre a Aurora Health"
      current="Sobre nós"
      description="Uma clínica fictícia com várias especialidades, onde toda a família pode conhecer os serviços e a equipe de saúde."
    />
    <section class="home-about clinic-about-story" aria-labelledby="about-story">
      <div class="home-wrap home-about-grid">
        <div class="clinic-about-photo">
          <img
            class="home-image"
            src="/medics/placeholders/home-landscape.png"
            alt=""
            width="960"
            height="640"
          />
        </div>
        <div>
          <p class="home-label">A clínica</p>
          <h2 id="about-story">Cuidar de toda a família</h2>
          <p>
            O diretório amostral reúne consultas especializadas, serviços de diagnóstico e fisioterapia. Cada
            página de especialidade mostra como pode ser uma visita de exemplo.
          </p>
          <p>
            Visite a página de contato para o horário de atendimento, detalhes da clínica e perguntas gerais.
          </p>
        </div>
      </div>
    </section>
    <section class="home-services clinic-about-guide" aria-labelledby="about-guide">
      <div class="home-wrap">
        <div class="home-section-intro">
          <p class="home-label">Explore a clínica</p>
          <h2 id="about-guide">Encontre o que você precisa</h2>
        </div>
        <div class="home-grid home-grid-three">
          <RouterLink class="home-service-card" to="/servicos"
            ><span class="home-service-icon"><i class="fa fa-heartbeat" aria-hidden="true"></i></span>
            <h3>Explore as especialidades</h3>
            <p>Navegue pelos serviços de atendimento e diagnóstico ilustrativos da clínica.</p>
            <span class="home-arrow" aria-hidden="true">→</span></RouterLink
          >
          <RouterLink class="home-service-card" to="/medicos"
            ><span class="home-service-icon"><i class="fa fa-user-md" aria-hidden="true"></i></span>
            <h3>Conheça a equipe de demonstração</h3>
            <p>Encontre perfis médicos fictícios e suas especialidades.</p>
            <span class="home-arrow" aria-hidden="true">→</span></RouterLink
          >
          <RouterLink class="home-service-card" to="/contato"
            ><span class="home-service-icon"><i class="fa fa-envelope-o" aria-hidden="true"></i></span>
            <h3>Fale com a clínica</h3>
            <p>Encontre o horário de atendimento e veja como entrar em contato com a clínica por e-mail.</p>
            <span class="home-arrow" aria-hidden="true">→</span></RouterLink
          >
        </div>
      </div>
    </section>
  </main>
</template>
