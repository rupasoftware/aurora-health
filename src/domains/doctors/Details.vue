<script setup>
import { computed } from 'vue'
import PageBreadcrumbs from '../../shared/ui/Breadcrumbs.vue'
import { services } from '../services/content.js'
import { doctors } from './content.js'
import { doctorDetails } from './doctorDetails.js'
import RelatedDoctors from './Related.vue'

defineOptions({ name: 'DoctorDetailsPage' })

const { id } = defineProps({ id: { type: String, required: true } })
const parent = { to: '/medicos', label: 'Médicos' }

// Resolve the doctor, its extended profile, and the matching specialty.
const doctor = computed(() => doctors.find((item) => item.id === id))
const profile = computed(() => doctorDetails[id])
const service = computed(() => services.find((item) => item.id === profile.value.specialtyId))

// Static consultation facts shown in the sidebar.
const facts = computed(() => [
  { icon: 'fa-calendar-o', label: 'Disponibilidade', text: profile.value.availability },
  { icon: 'fa-clock-o', label: 'Duração', text: profile.value.duration },
  { icon: 'fa-map-marker', label: 'Localização', text: 'Unidade principal · São Paulo (SP)' },
  { icon: 'fa-video-camera', label: 'Modalidade de atendimento', text: profile.value.format },
  { icon: 'fa-credit-card', label: 'Valor da consulta', text: 'Fale com a clínica' },
])
</script>

<template>
  <main id="home-content">
    <section class="clinic-doctor-profile">
      <div class="home-wrap">
        <PageBreadcrumbs :current="doctor.label" :parent="parent" />
        <article class="clinic-doctor-sheet" aria-labelledby="doctor-profile-title">
          <!-- Header: portrait, role, languages, and contact action -->
          <header class="clinic-doctor-overview">
            <img
              class="clinic-doctor-portrait"
              src="/medics/placeholders/home-portrait.png"
              alt=""
              width="384"
              height="384"
            />
            <div>
              <p class="home-label">{{ doctor.specialty }}</p>
              <h1 id="doctor-profile-title">{{ doctor.label }}</h1>
              <p class="clinic-doctor-role">{{ profile.role }}</p>
              <p class="clinic-doctor-example">Perfil profissional fictício</p>
              <p class="clinic-doctor-experience">
                {{ doctor.experience }} <span aria-hidden="true">·</span>
                {{ doctor.audience }}
              </p>
              <p class="clinic-doctor-languages">
                <i class="fa fa-language" aria-hidden="true"></i>
                <span><strong>Idiomas</strong> {{ profile.languages }}</span>
              </p>
              <RouterLink
                class="home-button"
                :to="{
                  path: '/contato',
                  query: { medico: id, especialidade: profile.specialtyId },
                  hash: '#mensagem',
                }"
              >
                <i class="fa fa-envelope-o" aria-hidden="true"></i> Pergunte sobre este perfil
                <span aria-hidden="true">→</span>
              </RouterLink>
            </div>
          </header>
          <div class="clinic-doctor-info">
            <!-- Main profile content -->
            <div class="clinic-doctor-sections">
              <section>
                <h2>Sobre o médico</h2>
                <p>{{ profile.about }}</p>
              </section>
              <section>
                <h2>Áreas de atuação</h2>
                <ul class="clinic-doctor-expertise">
                  <li v-for="area in doctor.expertise" :key="area">
                    <i class="fa fa-check-circle-o" aria-hidden="true"></i>{{ area }}
                  </li>
                </ul>
              </section>
              <section class="clinic-doctor-education">
                <h2>Formação e qualificações</h2>
                <ul>
                  <li>
                    <i class="fa fa-graduation-cap" aria-hidden="true"></i>
                    <div>
                      <strong>Educação médica</strong>
                      <p>Graduação em Medicina (exemplo)</p>
                    </div>
                  </li>
                  <li>
                    <i class="fa fa-certificate" aria-hidden="true"></i>
                    <div>
                      <strong>Formação especializada</strong>
                      <p>{{ profile.specialistTraining }}</p>
                    </div>
                  </li>
                </ul>
              </section>
            </div>
            <!-- Consultation facts -->
            <aside class="clinic-doctor-facts" aria-labelledby="consultation-details-title">
              <h2 id="consultation-details-title">Informações sobre a consulta</h2>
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
            <h2>Relatos de pacientes</h2>
            <figure>
              <blockquote>{{ profile.quote }}</blockquote>
              <figcaption>Relato ilustrativo de paciente</figcaption>
            </figure>
          </section>
          <!-- Link to the matching specialty page -->
          <RouterLink class="clinic-doctor-related" :to="'/servicos/detalhes/' + service.id">
            <span
              ><strong>{{ service.label }}</strong
              ><small>Saiba mais sobre esta especialidade no catálogo de serviços.</small></span
            >
            <span aria-hidden="true">→</span>
          </RouterLink>
        </article>
      </div>
    </section>
    <RelatedDoctors :ids="profile.relatedIds" title="Mais perfis médicos" label="Explore a equipe" />
  </main>
</template>
