<script setup>
import {
  aboutHeader,
  aboutSections,
  aboutStory,
  clinicImage,
  guideLinks,
  principles,
  commitments,
  steps,
} from '../data/content.js'
import InnerPageHeader from '@/shared/components/PageHeader.vue'
import GridSection from '@/shared/components/GridSection.vue'
import IconLink from '@/shared/components/IconLink.vue'
import InfoCard from '@/shared/components/InfoCard.vue'
import ContactBanner from '@/shared/components/ContactBanner.vue'
import AboutSpaces from '../sections/SpacesSection.vue'

// About page: story, principles, spaces, visit steps, and guide links.
defineOptions({ name: 'AboutPage' })
</script>

<template>
  <main id="home-content" class="about-page">
    <InnerPageHeader v-bind="aboutHeader" />
    <!-- Clinic story and mission -->
    <section class="home-about clinic-about-story" aria-labelledby="about-story">
      <div class="home-wrap home-about-grid">
        <div class="clinic-about-photo">
          <img
            class="home-image"
            :src="clinicImage"
            alt=""
            width="960"
            height="640"
          />
        </div>
        <div>
          <p class="home-label">{{ aboutStory.label }}</p>
          <h2 id="about-story">{{ aboutStory.title }}</h2>
          <p v-for="paragraph in aboutStory.paragraphs" :key="paragraph">{{ paragraph }}</p>
        </div>
      </div>
    </section>
    <!-- Mission, vision, and values -->
    <GridSection
      class="about-section about-purpose"
      :title="aboutSections.purpose.title"
      :label="aboutSections.purpose.label"
      :description="aboutSections.purpose.description"
      grid-class="home-grid-three"
    >
      <InfoCard v-for="item in principles" :key="item.title" v-bind="item" />
    </GridSection>
    <!-- Care commitments -->
    <section class="about-section about-commitment" aria-labelledby="about-commitment">
      <div class="home-wrap about-commitment-layout">
        <div class="about-intro">
          <p class="home-label">{{ aboutSections.commitment.label }}</p>
          <h2 id="about-commitment">{{ aboutSections.commitment.title }}</h2>
          <p>{{ aboutSections.commitment.description }}</p>
        </div>
        <div class="about-commitment-grid">
          <InfoCard v-for="item in commitments" :key="item.title" v-bind="item" />
        </div>
      </div>
    </section>
    <!-- Clinic spaces with the gallery lightbox -->
    <AboutSpaces />
    <!-- Visit steps -->
    <section class="about-section" aria-labelledby="about-steps">
      <div class="home-wrap">
        <div class="home-section-intro">
          <p class="home-label">{{ aboutSections.steps.label }}</p>
          <h2 id="about-steps">{{ aboutSections.steps.title }}</h2>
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
    <!-- Links to services, doctors, and contact -->
    <GridSection
      class="home-services clinic-about-guide"
      :title="aboutSections.guide.title"
      :label="aboutSections.guide.label"
      heading-id="about-guide"
      grid-class="home-grid-three"
    >
      <IconLink v-for="link in guideLinks" :key="link.to" v-bind="link" />
    </GridSection>
    <ContactBanner />
  </main>
</template>

<style lang="scss" src="../styles/_about.scss"></style>
