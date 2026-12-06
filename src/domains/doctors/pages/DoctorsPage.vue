<script setup>
import { computed, ref } from 'vue'
import InnerPageHeader from '@/shared/components/PageHeader.vue'
import GridSection from '@/shared/components/GridSection.vue'
import ContactBanner from '@/shared/components/ContactBanner.vue'
import { doctors, doctorsDirectory, doctorsHeader } from '../data/doctors.js'
import DoctorCard from '../components/DoctorCard.vue'

defineOptions({ name: 'DoctorsPage' })

const selectedSpecialty = ref('')
const specialties = [...new Set(doctors.map((doctor) => doctor.specialty))]
const visibleDoctors = computed(() =>
  selectedSpecialty.value
    ? doctors.filter((doctor) => doctor.specialty === selectedSpecialty.value)
    : doctors,
)
</script>

<template>
  <main id="home-content">
    <InnerPageHeader v-bind="doctorsHeader" />
    <!-- Directory of all doctor profiles -->
    <GridSection
      id="directory-list"
      class="home-services clinic-directory-list"
      :title="doctorsDirectory.title"
      :description="doctorsDirectory.description"
      grid-class="clinic-doctor-grid"
    >
      <template #before>
        <div class="clinic-filters clinic-doctor-filters" role="group" aria-label="Filtrar por especialidade">
          <button
            v-for="specialty in ['', ...specialties]"
            :key="specialty"
            type="button"
            :aria-pressed="selectedSpecialty === specialty"
            @click="selectedSpecialty = specialty"
          >
            {{ specialty || 'Todos' }}
          </button>
        </div>
      </template>
      <DoctorCard v-for="doctor in visibleDoctors" :key="doctor.id" :doctor="doctor" />
      <template #after>
        <p class="clinic-summary-note">{{ doctorsDirectory.note }}</p>
      </template>
    </GridSection>
    <ContactBanner />
  </main>
</template>
