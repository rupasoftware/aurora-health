<script setup>
import InnerPageHeader from '../../../shared/ui/PageHeader.vue'
import { doctors } from '../domain/doctors.js'
import DoctorCard from './Card.vue'

defineOptions({ name: 'DoctorsPage' })

const visibleDoctors = doctors
</script>

<template>
  <main id="home-content">
    <InnerPageHeader
      title="Nossa equipe médica"
      current="Médicos"
      description="Pesquise os perfis médicos fictícios da clínica por especialidade."
    />
    <section class="home-services clinic-directory-list" id="directory-list">
      <div class="home-wrap">
        <div class="home-section-intro">
          <h2>Equipe médica</h2>
          <p>Escolha um perfil para aprender sobre sua especialidade.</p>
        </div>
        <div class="home-grid home-grid-four">
          <DoctorCard v-for="doctor in visibleDoctors" :key="doctor.id" :doctor="doctor" />
        </div>
        <p class="clinic-summary-note">As informações desta demonstração são fictícias.</p>
      </div>
    </section>
  </main>
</template>
