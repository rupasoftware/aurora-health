<script setup>
import InnerPageHeader from '../../../shared/ui/PageHeader.vue'
import GridSection from '../../../shared/ui/GridSection.vue'
import { doctors } from '../domain/doctors.js'
import DoctorCard from './Card.vue'

defineOptions({ name: 'DoctorsPage' })
</script>

<template>
  <main id="home-content">
    <InnerPageHeader
      title="Nossa equipe médica"
      current="Médicos"
      description="Pesquise os perfis médicos fictícios da clínica por especialidade."
    />
    <GridSection
      id="directory-list"
      class="home-services clinic-directory-list"
      title="Equipe médica"
      description="Escolha um perfil para aprender sobre sua especialidade."
      grid-class="home-grid-four"
    >
      <DoctorCard v-for="doctor in doctors" :key="doctor.id" :doctor="doctor" />
      <template #after>
        <p class="clinic-summary-note">As informações desta demonstração são fictícias.</p>
      </template>
    </GridSection>
  </main>
</template>
