<script setup>
import InnerPageHeader from '../../../shared/ui/PageHeader.vue'
import GridSection from '../../../shared/ui/GridSection.vue'
import IconLink from '../../../shared/ui/IconLink.vue'
import InfoCard from '../../../shared/ui/InfoCard.vue'
import AboutSpaces from './Spaces.vue'

defineOptions({ name: 'AboutPage' })

const imagePlaceholder = '/medics/placeholders/home-landscape.png'

const guideLinks = [
  {
    to: '/servicos',
    icon: 'fa-heartbeat',
    title: 'Explore as especialidades',
    description: 'Navegue pelos serviços de atendimento e diagnóstico ilustrativos da clínica.',
    action: 'Ver especialidades',
  },
  {
    to: '/medicos',
    icon: 'fa-user-md',
    title: 'Conheça a equipe de demonstração',
    description: 'Encontre perfis médicos fictícios e suas especialidades.',
    action: 'Ver equipe',
  },
  {
    to: '/contato',
    icon: 'fa-envelope-o',
    title: 'Fale com a clínica',
    description: 'Encontre o horário de atendimento e veja como entrar em contato com a clínica por e-mail.',
    action: 'Ver contato',
  },
]

const principles = [
  { icon: 'fa-bullseye', title: 'Missão', description: 'Oferecer um atendimento acolhedor e acessível para toda a família.' },
  { icon: 'fa-eye', title: 'Visão', description: 'Conectar diferentes especialidades para cuidar da saúde de forma integrada.' },
  { icon: 'fa-heart-o', title: 'Valores', description: 'Agir com ética, respeito e responsabilidade em cada etapa do cuidado.' },
]

const commitments = [
  { icon: 'fa-users', title: 'Atendimento multidisciplinar', description: 'Diferentes especialidades reunidas em um só lugar.' },
  { icon: 'fa-heartbeat', title: 'Cuidado humanizado', description: 'Atenção às necessidades individuais de cada paciente.' },
  { icon: 'fa-shield', title: 'Segurança e responsabilidade', description: 'Boas práticas e atenção à qualidade do atendimento.' },
  { icon: 'fa-wheelchair', title: 'Acolhimento e acessibilidade', description: 'Espaços pensados para receber todos com conforto e respeito.' },
]

const steps = [
  { title: 'Conheça os serviços', description: 'Encontre a especialidade adequada para a sua necessidade.' },
  { title: 'Entre em contato', description: 'Esclareça suas dúvidas com a clínica.' },
  { title: 'Receba orientações', description: 'Conheça os próximos passos para se preparar para o atendimento.' },
]
</script>

<template>
  <main id="home-content" class="about-page">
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
            :src="imagePlaceholder"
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
    <GridSection
      class="about-section about-purpose"
      title="O que nos move"
      label="Nosso propósito"
      description="Princípios que orientam nossa atuação."
      grid-class="home-grid-three"
    >
      <InfoCard v-for="item in principles" :key="item.title" v-bind="item" />
    </GridSection>
    <section class="about-section about-commitment" aria-labelledby="about-commitment">
      <div class="home-wrap about-commitment-layout">
        <div class="about-intro">
          <p class="home-label">Nosso compromisso</p>
          <h2 id="about-commitment">Cuidado em cada detalhe</h2>
          <p>Além das consultas, o cuidado inclui escuta, orientações claras e atenção às necessidades de cada paciente.</p>
        </div>
        <div class="about-commitment-grid">
          <InfoCard v-for="item in commitments" :key="item.title" v-bind="item" />
        </div>
      </div>
    </section>
    <AboutSpaces />
    <section class="about-section" aria-labelledby="about-steps">
      <div class="home-wrap">
        <div class="home-section-intro">
          <p class="home-label">Seu atendimento</p>
          <h2 id="about-steps">Do primeiro contato ao cuidado</h2>
        </div>
        <ol class="about-steps">
          <li v-for="step in steps" :key="step.title">
            <div>
              <h3>{{ step.title }}</h3>
              <p>{{ step.description }}</p>
            </div>
          </li>
        </ol>
      </div>
    </section>
    <GridSection
      class="home-services clinic-about-guide"
      title="Encontre o que você precisa"
      label="Explore a clínica"
      heading-id="about-guide"
      grid-class="home-grid-three"
    >
      <IconLink v-for="link in guideLinks" :key="link.to" v-bind="link" />
    </GridSection>
    <section class="about-section" aria-labelledby="about-contact">
      <div class="home-wrap home-visit-box about-contact">
        <i class="fa fa-calendar-o about-contact-icon" aria-hidden="true"></i>
        <div>
          <h2 id="about-contact">Fale com a Aurora Health</h2>
          <p>Tire suas dúvidas sobre os serviços e o horário de atendimento.</p>
        </div>
        <RouterLink class="home-button" to="/contato#mensagem">
          <i class="fa fa-envelope-o" aria-hidden="true"></i> Entrar em contato
          <span aria-hidden="true">&rarr;</span>
        </RouterLink>
      </div>
    </section>
  </main>
</template>

<style>
.about-page {
  --about-section-space: clamp(24px, 3vw, 42px);
}
.about-page > :not(.clinic-inner-hero) .home-wrap { width: min(1120px, 85%); }
.about-page .clinic-about-story.home-about { padding-block: var(--about-section-space) 0; }
.about-page .clinic-about-story .home-about-grid { align-items: start; gap: clamp(22px, 3.5vw, 48px); }
.about-page .clinic-about-story .clinic-about-photo { border-radius: 17px; }
.about-page .clinic-about-story .clinic-about-photo .home-image { aspect-ratio: 2.15; }
.about-page .clinic-about-story h2, .about-page .about-section h2 {
  font-size: clamp(25px, 3vw, 38px);
  line-height: 1.13;
  letter-spacing: -.05em;
}
.about-page .clinic-about-story p, .about-page .about-intro p { margin: 8px 0 0; }
.about-page .clinic-about-story .home-label, .about-page .about-intro .home-label { margin: 0 0 6px; }
.about-page .about-section { padding-block: var(--about-section-space); }
.about-page .about-section .home-section-intro { margin-bottom: clamp(16px, 2vw, 25px); }
.about-page .about-section .home-section-intro > p:not(.home-label) { margin: 6px auto 0; }
.about-page .about-purpose .card-surface, .about-page .about-space { background: var(--panel-background); }
.about-page .about-commitment { background: var(--section-background); }
.about-page .about-commitment-layout {
  display: grid;
  grid-template-columns: minmax(0, .85fr) minmax(0, 1.55fr);
  align-items: center;
  gap: clamp(20px, 4vw, 56px);
}
.about-page .about-commitment-grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 12px;
}
.about-page .about-commitment-grid .info-card { padding: 14px; }
.about-page .about-commitment-grid .info-card .home-service-icon { width: 44px; height: 44px; font-size: 23px; }
.about-page .about-space { overflow: hidden; }
.about-page .about-space button:focus-visible { outline-offset: -4px; }
.about-page .about-space .home-image { aspect-ratio: 2.15; }
.about-page .about-space-copy { display: flex; gap: 12px; padding: 13px 16px 16px; }
.about-page .about-space-copy > .fa { color: var(--home-teal); flex: none; font-size: 23px; }
.about-page .about-space-copy p { margin: 4px 0 0; }
.about-page .about-steps {
  list-style: none;
  counter-reset: about-step;
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 22px;
  margin: 0;
  padding: 0;
}
.about-page .about-steps li { display: flex; align-items: flex-start; gap: 14px; counter-increment: about-step; }
.about-page .about-steps li::before {
  content: counter(about-step, decimal-leading-zero);
  display: grid;
  place-items: center;
  flex: 0 0 48px;
  height: 48px;
  border-radius: 50%;
  background: #dff1f4;
  color: var(--home-teal);
  font-size: 21px;
  font-weight: 800;
}
.about-page .about-steps p { margin: 5px 0 0; }
.about-page .about-contact.home-visit-box {
  display: grid;
  grid-template-columns: auto minmax(0, 1fr) auto;
  gap: clamp(15px, 2.5vw, 30px);
  align-items: center;
  padding: clamp(18px, 2.4vw, 30px);
  background:
    radial-gradient(ellipse at -12% -45%, #ffffff1a 0 43%, transparent 43.5%),
    radial-gradient(ellipse at 112% 150%, #ffffff1a 0 39%, transparent 39.5%),
    var(--callout-background);
  color: white;
  border-radius: 15px;
}
.about-page .about-contact.home-visit-box::after { content: none; }
.about-page .about-contact-icon {
  display: grid;
  place-items: center;
  width: 54px;
  height: 54px;
  border-radius: 50%;
  background: #ffffff24;
  font-size: 26px;
}
.about-page .about-contact h2 { color: white; font-size: clamp(22px, 2.3vw, 30px); }
.about-page .about-contact p { margin: 5px 0 0; color: white; }
.about-page .about-contact .home-button { background: white; color: var(--home-navy) !important; }
.about-page .about-contact .home-button:hover { background: var(--home-cyan); }

@media (max-width: 991px) {
  .about-page .about-commitment-layout { grid-template-columns: minmax(0, 1fr); }
}
@media (max-width: 767px) {
  .about-page > :not(.clinic-inner-hero) .home-wrap { width: calc(100% - 30px); }
  .about-page .clinic-about-story .clinic-about-photo { order: 0; }
  .about-page .about-section .home-grid-three,
  .about-page .about-steps { grid-template-columns: minmax(0, 1fr); }
  .about-page .about-contact.home-visit-box { grid-template-columns: auto minmax(0, 1fr); }
  .about-page .about-contact .home-button { grid-column: 1 / -1; }
}
@media (max-width: 520px) {
  .about-page .about-commitment-grid { grid-template-columns: minmax(0, 1fr); }
}
</style>
