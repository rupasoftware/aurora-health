<script setup>
import ContactBanner from '@/shared/components/ContactBanner.vue'
import { computed } from 'vue'
import PageHeader from '@/shared/components/PageHeader.vue'
import { services } from '@/domains/services/data/services.js'
import { doctorDetailsContent, doctors } from '../data/doctors.js'
import { doctorDetails } from '../data/doctorDetails.js'
import RelatedDoctors from '../sections/RelatedDoctorsSection.vue'

defineOptions({ name: 'DoctorDetailsPage' })

const { slug } = defineProps({ slug: { type: String, required: true } })
const content = doctorDetailsContent
const parent = { to: '/medicos', label: content.parentLabel }

// Resolve the doctor, its extended profile, and the matching specialty.
const doctor = computed(() => doctors.find((item) => item.slug === slug))
const profile = computed(() => doctorDetails[doctor.value.id])
const service = computed(() => services.find((item) => item.id === profile.value.specialtyId))

// Static consultation facts shown in the sidebar.
const facts = computed(() => [
  { icon: 'fa-calendar-o', label: content.facts.availability, text: profile.value.availability },
  { icon: 'fa-clock-o', label: content.facts.duration, text: profile.value.duration },
  { icon: 'fa-map-marker', label: content.facts.location, text: content.facts.locationText },
  { icon: 'fa-video-camera', label: content.facts.format, text: profile.value.format },
  { icon: 'fa-credit-card', label: content.facts.price, text: content.facts.priceText },
])
</script>

<template>
  <main id="home-content">
    <PageHeader :title="doctor.label" :description="profile.role" :parent="parent">
      <p class="clinic-doctor-experience">{{ doctor.experience }} · {{ doctor.audience }}</p>
    </PageHeader>
    <section class="clinic-doctor-profile">
      <div class="home-wrap">
        <article class="clinic-doctor-sheet" aria-labelledby="doctor-profile-title">
          <!-- Header: portrait, role, languages, and contact action -->
          <header class="clinic-doctor-overview">
            <img
              class="clinic-doctor-portrait"
              :src="doctor.portrait"
              alt=""
              width="384"
              height="384"
            />
            <div>
              <p class="home-label">{{ doctor.specialty }}</p>
              <h2 id="doctor-profile-title">{{ doctor.label }}</h2>
              <p class="clinic-doctor-role">{{ profile.role }}</p>
              <p class="clinic-doctor-example">{{ content.example }}</p>
              <p class="clinic-doctor-experience">
                {{ doctor.experience }} <span aria-hidden="true">·</span>
                {{ doctor.audience }}
              </p>
              <p class="clinic-doctor-languages">
                <i class="fa fa-language" aria-hidden="true"></i>
                <span><strong>{{ content.languagesLabel }}</strong> {{ profile.languages }}</span>
              </p>
              <RouterLink
                class="home-button"
                :to="{
                  path: '/contato',
                  query: { medico: doctor.slug, especialidade: service?.slug },
                  hash: '#mensagem',
                }"
              >
                <i class="fa fa-envelope-o" aria-hidden="true"></i> {{ content.contactAction }}
                <span aria-hidden="true">→</span>
              </RouterLink>
            </div>
          </header>
          <div class="clinic-doctor-info">
            <!-- Main profile content -->
            <div class="clinic-doctor-sections">
              <section>
                <h2>{{ content.aboutTitle }}</h2>
                <p>{{ profile.about }}</p>
              </section>
              <section>
                <h2>{{ content.expertiseTitle }}</h2>
                <ul class="clinic-doctor-expertise">
                  <li v-for="area in doctor.expertise" :key="area">
                    <i class="fa fa-check-circle-o" aria-hidden="true"></i>{{ area }}
                  </li>
                </ul>
              </section>
              <section class="clinic-doctor-education">
                <h2>{{ content.educationTitle }}</h2>
                <ul>
                  <li>
                    <i class="fa fa-graduation-cap" aria-hidden="true"></i>
                    <div>
                      <strong>{{ content.educationMedical }}</strong>
                      <p>{{ content.educationMedicalText }}</p>
                    </div>
                  </li>
                  <li>
                    <i class="fa fa-certificate" aria-hidden="true"></i>
                    <div>
                      <strong>{{ content.educationSpecialized }}</strong>
                      <p>{{ profile.specialistTraining }}</p>
                    </div>
                  </li>
                </ul>
              </section>
            </div>
            <!-- Consultation facts -->
            <aside class="clinic-doctor-facts" aria-labelledby="consultation-details-title">
              <h2 id="consultation-details-title">{{ content.consultationTitle }}</h2>
              <dl>
                <div v-for="fact in facts" :key="fact.label">
                  <dt><i class="fa" :class="fact.icon" aria-hidden="true"></i>{{ fact.label }}</dt>
                  <dd>{{ fact.text }}</dd>
                </div>
              </dl>
            </aside>
          </div>
          <!-- Patient quote -->
          <section class="clinic-doctor-feedback">
            <h2>{{ content.feedbackTitle }}</h2>
            <figure>
              <blockquote>{{ profile.quote }}</blockquote>
              <figcaption>{{ content.feedbackCaption }}</figcaption>
            </figure>
          </section>
          <!-- Link to the matching specialty page -->
          <RouterLink class="clinic-doctor-related" :to="'/servicos/detalhes/' + service.slug">
            <span
              ><strong>{{ service.label }}</strong
              ><small>{{ content.relatedNote }}</small></span
            >
            <span aria-hidden="true">→</span>
          </RouterLink>
        </article>
      </div>
    </section>
    <RelatedDoctors
      :ids="profile.relatedIds"
      :title="content.relatedTitle"
      :label="content.relatedLabel"
    />
    <ContactBanner />
  </main>
</template>
