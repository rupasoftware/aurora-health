<script setup>
import { homeHero, homeAbout, homeServices, visitSteps } from './content.js'
import { services } from '../services/content.js'
import Questions from '../faq/Questions.vue'
import { visitQuestions } from '../faq/content.js'
import IconLink from '../../shared/ui/IconLink.vue'
import InfoCard from '../../shared/ui/InfoCard.vue'
import ContactBanner from '../../shared/ui/ContactBanner.vue'
import HomeDoctors from './Doctors.vue'
import HomeReviews from './Reviews.vue'

// Home page composition: hero, about, services, team, reviews, visit steps, FAQ, and banner.
defineOptions({ name: 'HomePage' })

// Only services with a short summary are featured in the list.
const featuredServices = services.filter((service) => service.shortSummary)
</script>

<template>
  <main id="home-content">
    <!-- Hero -->
    <section class="home-hero ref-hero">
      <div class="home-wrap ref-hero-grid" data-enter>
        <div class="ref-hero-copy">
          <p class="home-label">{{ homeHero.label }}</p>
          <h1>{{ homeHero.title }} <span>{{ homeHero.emphasis }}</span></h1>
          <p class="home-lead">{{ homeHero.description }}</p>
          <div class="home-actions">
            <RouterLink class="home-button" to="/contato#mensagem"
              ><i class="fa fa-envelope-o" aria-hidden="true"></i> Envie uma pergunta</RouterLink
            ><RouterLink class="home-text-link" to="/servicos">Explorar serviços →</RouterLink>
          </div>
          <ul class="ref-hero-services" aria-label="Tipos de cuidados">
            <li v-for="{ icon, label } in homeHero.careTypes" :key="label">
              <i class="fa" :class="icon" aria-hidden="true"></i> {{ label }}
            </li>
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
    <!-- About -->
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
          <p class="home-label">{{ homeAbout.label }}</p>
          <h2>{{ homeAbout.title }}</h2>
          <p>{{ homeAbout.description }}</p>
          <ul class="ref-about-features">
            <li v-for="{ icon, label } in homeAbout.features" :key="label">
              <i class="fa" :class="icon" aria-hidden="true"></i> {{ label }}
            </li>
          </ul>
          <RouterLink class="home-button" to="/sobre">Saiba mais sobre nós →</RouterLink>
        </div>
      </div>
    </section>
    <!-- Featured services -->
    <section class="ref-services">
      <div class="home-wrap ref-services-grid">
        <div>
          <p class="home-label">{{ homeServices.label }}</p>
          <h2>{{ homeServices.title }}</h2>
          <p>{{ homeServices.description }}</p>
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
    <!-- Team and reviews -->
    <HomeDoctors />
    <HomeReviews />
    <!-- Visit steps -->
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
    <!-- FAQ preview -->
    <section class="ref-faq" aria-labelledby="home-faq">
      <div class="home-wrap ref-faq-grid">
        <div class="ref-faq-intro">
          <p class="home-label">Dúvidas comuns</p>
          <h2 id="home-faq">Perguntas frequentes</h2>
          <p>Confira as principais dúvidas sobre os serviços e o funcionamento da clínica.</p>
          <RouterLink class="home-button ref-faq-link" to="/perguntas-frequentes">Ver todas as perguntas →</RouterLink>
        </div>
        <div class="editorial-faq">
          <Questions :questions="visitQuestions" />
        </div>
      </div>
    </section>
    <ContactBanner
      title="Perguntas sobre a sua visita?"
      description="Encontre os dados de contato da amostra da clínica e horário de atendimento."
      to="/contato#contact-details"
      action="Ver horário de atendimento"
    />
  </main>
</template>
