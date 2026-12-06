<script setup>
import { defineAsyncComponent, hydrateOnVisible } from 'vue'
import { imageUrl } from '@/shared/utils/imageUrl.js'
import { homeHero, homeAbout, homeServices, homeSections, visitSteps } from '../data/content.js'
import { services } from '@/domains/services/data/services.js'
import { visitQuestions } from '@/domains/faq/data/questions.js'
import IconLink from '@/shared/components/IconLink.vue'
import ContactBanner from '@/shared/components/ContactBanner.vue'

const Questions = defineAsyncComponent({
  loader: () => import('@/domains/faq/sections/QuestionsSection.vue'),
  hydrate: hydrateOnVisible({ rootMargin: '160px' }),
})
const HomeDoctors = defineAsyncComponent({
  loader: () => import('../sections/DoctorsSection.vue'),
  hydrate: hydrateOnVisible({ rootMargin: '160px' }),
})
const HomeReviews = defineAsyncComponent({
  loader: () => import('../sections/ReviewsSection.vue'),
  hydrate: hydrateOnVisible({ rootMargin: '160px' }),
})

// Home page composition: hero, about, services, team, reviews, visit steps, FAQ, and banner.
defineOptions({ name: 'HomePage' })

// Only services with a short summary are featured in the list.
const featuredServices = services.filter((service) => service.shortSummary)
const imageBase = import.meta.env.VITE_R2_IMAGES_URL?.trim().replace(/\/+$/, '')
const usesLocalImages = !imageBase || imageBase === '/images'
</script>

<template>
  <main id="home-content">
    <!-- Hero -->
    <section id="inicio" class="home-hero ref-hero">
      <picture>
        <source
          v-if="usesLocalImages"
          media="(max-width: 600px)"
          srcset="/images/services/family-consultation-mobile.webp"
        />
        <img
          class="ref-hero-photo"
          :src="imageUrl('services/family-consultation.webp')"
          :srcset="usesLocalImages ? '/images/services/family-consultation-mobile.webp 720w, /images/services/family-consultation.webp 1600w' : undefined"
          :sizes="usesLocalImages ? '100vw' : undefined"
          alt=""
          width="1600"
          height="1068"
          fetchpriority="high"
        />
      </picture>
      <div class="home-wrap ref-hero-grid">
        <div class="ref-hero-copy">
          <h1>{{ homeHero.title }}</h1>
          <p class="home-lead">{{ homeHero.description }}</p>
          <div class="home-actions">
            <RouterLink class="home-button" to="/contato#mensagem"
              ><i class="fa fa-envelope-o" aria-hidden="true"></i> {{ homeSections.hero.questionAction }}</RouterLink
            ><RouterLink class="home-button ref-hero-secondary" to="/servicos"
              >{{ homeSections.hero.servicesAction }} →</RouterLink
            >
          </div>
          <ul class="ref-hero-services" :aria-label="homeSections.hero.careTypesLabel">
            <li v-for="label in homeHero.careTypes" :key="label">
              {{ label }}
            </li>
          </ul>
        </div>
      </div>
    </section>
    <!-- About -->
    <section class="ref-about">
      <div class="home-wrap ref-about-grid">
        <div class="ref-about-media">
          <img
            class="home-image"
            :src="imageUrl('facilities/clinic-lobby.webp')"
            alt=""
            width="960"
            height="640"
            loading="lazy"
          />
        </div>
        <div class="ref-about-copy">
          <h2>{{ homeAbout.title }}</h2>
          <p>{{ homeAbout.description }}</p>
          <ul class="ref-about-features">
            <li v-for="{ label, description } in homeAbout.features" :key="label">
              <strong>{{ label }}</strong>
              <span>{{ description }}</span>
            </li>
          </ul>
          <RouterLink class="home-button" to="/sobre">{{ homeSections.hero.aboutAction }} →</RouterLink>
        </div>
      </div>
    </section>
    <!-- Featured services -->
    <section class="ref-services">
      <div class="home-wrap ref-services-grid">
        <div class="ref-services-intro">
          <h2>{{ homeServices.title }}</h2>
          <p>{{ homeServices.description }}</p>
          <div class="ref-service-media">
            <img class="home-image" :src="imageUrl('services/home-exam.webp')" alt="" width="960" height="640" loading="lazy" />
          </div>
          <RouterLink class="home-text-link" to="/contato#mensagem">
            {{ homeSections.hero.servicesContactAction }} <span aria-hidden="true">→</span>
          </RouterLink>
        </div>
        <ul class="ref-services-list">
          <li v-for="service in featuredServices" :key="service.id">
            <IconLink
              :to="'/servicos/detalhes/' + service.slug"
              :icon="service.icon"
              :title="service.label"
              :description="service.shortSummary"
              compact
            />
          </li>
        </ul>
      </div>
    </section>
    <!-- Team and reviews -->
    <HomeDoctors />
    <HomeReviews />
    <!-- Visit steps -->
    <section class="ref-visit-steps" aria-labelledby="home-visit-steps">
      <div class="home-wrap">
        <div class="home-section-intro">
          <h2 id="home-visit-steps">{{ homeSections.visit.title }}</h2>
          <p>{{ homeSections.visit.description }}</p>
        </div>
        <ol class="ref-steps-grid">
          <li v-for="(step, index) in visitSteps" :key="step.title">
            <span aria-hidden="true">{{ String(index + 1).padStart(2, '0') }}</span>
            <h3>{{ step.title }}</h3>
            <p>{{ step.description }}</p>
          </li>
        </ol>
      </div>
    </section>
    <!-- FAQ preview -->
    <section class="ref-faq" aria-labelledby="home-faq">
      <div class="home-wrap ref-faq-grid">
        <div class="ref-faq-intro">
          <h2 id="home-faq">{{ homeSections.faq.title }}</h2>
          <p>{{ homeSections.faq.description }}</p>
          <RouterLink class="home-button ref-faq-link" to="/perguntas-frequentes"
            >{{ homeSections.faq.action }} →</RouterLink
          >
        </div>
        <div class="editorial-faq">
          <Questions :questions="visitQuestions" />
        </div>
      </div>
    </section>
    <ContactBanner />
  </main>
</template>
