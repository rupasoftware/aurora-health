<script setup>
import { doctors } from '../domain/doctors.js'
import DoctorCard from './DoctorCard.vue'

const visibleDoctors = doctors
</script>

<template>
  <main id="home-content">
    <section class="home-hero clinic-inner-hero">
      <div class="home-wrap clinic-inner-hero-grid" data-enter>
        <div>
          <nav class="clinic-crumbs" aria-label="Caminho de navegação">
            <RouterLink to="/">Início</RouterLink><span aria-hidden="true">/</span
            ><span aria-current="page">Médicos</span>
          </nav>
          <h1>Nossa equipe médica</h1>
          <p class="home-lead">Pesquise os perfis médicos fictícios da clínica por especialidade.</p>
        </div>
      </div>
    </section>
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
