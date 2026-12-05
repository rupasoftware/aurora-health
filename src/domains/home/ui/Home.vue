<script setup>
import { services } from '../../services/domain/services.js'
import VisitQuestions from '../../faq/ui/VisitQuestions.vue'
import IconLink from '../../../shared/ui/IconLink.vue'
import InfoCard from '../../../shared/ui/InfoCard.vue'
import HomeDoctors from './Doctors.vue'
import HomeReviews from './Reviews.vue'

defineOptions({ name: 'HomePage' })

const featuredServices = services.filter((service) => service.shortSummary)
const visitSteps = [
  { icon: 'fa-calendar-o', title: 'Escolha o serviço', description: 'Encontre a especialidade que atende à sua necessidade.' },
  { icon: 'fa-comment-o', title: 'Entre em contato', description: 'Tire dúvidas e saiba como consultar a disponibilidade.' },
  { icon: 'fa-user-md', title: 'Realize a consulta', description: 'Converse com o profissional sobre suas necessidades.' },
  { icon: 'fa-heartbeat', title: 'Acompanhe seu cuidado', description: 'Siga as orientações e combine o acompanhamento, se necessário.' },
]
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
          <li v-for="service in featuredServices" :key="service.id">
            <IconLink
              :to="'/servicos/detalhes/' + service.id"
              :icon="service.icon"
              :title="service.label"
              :description="service.shortSummary"
              compact
            />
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
    <section class="ref-visit-steps" aria-labelledby="home-visit-steps">
      <div class="home-wrap">
        <div class="home-section-intro">
          <p class="home-label">Seu atendimento</p>
          <h2 id="home-visit-steps">Como funciona o atendimento</h2>
          <p>Do primeiro contato ao acompanhamento.</p>
        </div>
        <ol class="ref-steps-grid">
          <li v-for="(step, index) in visitSteps" :key="step.title">
            <InfoCard :icon="step.icon" :title="(index + 1) + '. ' + step.title" :description="step.description" />
          </li>
        </ol>
      </div>
    </section>
    <section class="ref-faq" aria-labelledby="home-faq">
      <div class="home-wrap ref-faq-grid">
        <div class="ref-faq-intro">
          <p class="home-label">Dúvidas comuns</p>
          <h2 id="home-faq">Perguntas frequentes</h2>
          <p>Confira as principais dúvidas sobre os serviços e o funcionamento da clínica.</p>
          <RouterLink class="home-button ref-faq-link" to="/perguntas-frequentes">Ver todas as perguntas →</RouterLink>
        </div>
        <div class="editorial-faq">
          <VisitQuestions />
        </div>
      </div>
    </section>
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
  </main>
</template>
