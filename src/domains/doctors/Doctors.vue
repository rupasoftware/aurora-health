<script setup>
import InnerPageHeader from '../../shared/ui/PageHeader.vue'
import GridSection from '../../shared/ui/GridSection.vue'
import ContactBanner from '../../shared/ui/ContactBanner.vue'
import { doctors, doctorsHeader } from './content.js'
import DoctorCard from './Card.vue'

defineOptions({ name: 'DoctorsPage' })
</script>

<template>
  <main id="home-content">
    <InnerPageHeader v-bind="doctorsHeader" />
    <!-- Directory of all doctor profiles -->
    <GridSection
      id="directory-list"
      class="home-services clinic-directory-list"
      title="Equipe médica"
      description="Escolha um perfil para aprender sobre sua especialidade."
      grid-class="clinic-doctor-grid"
    >
      <DoctorCard v-for="doctor in doctors" :key="doctor.id" :doctor="doctor" />
      <template #after>
        <p class="clinic-summary-note">As informações desta demonstração são fictícias.</p>
      </template>
    </GridSection>
    <ContactBanner
      title="Dúvidas sobre a equipe médica?"
      description="Use o formulário de contato para perguntar sobre um perfil ou uma especialidade."
    />
  </main>
</template>
