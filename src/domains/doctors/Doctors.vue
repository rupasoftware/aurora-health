<script setup>
import InnerPageHeader from '../../shared/ui/PageHeader.vue'
import GridSection from '../../shared/ui/GridSection.vue'
import ContactBanner from '../../shared/ui/ContactBanner.vue'
import { doctors, doctorsDirectory, doctorsHeader } from './content.js'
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
      :title="doctorsDirectory.title"
      :description="doctorsDirectory.description"
      grid-class="clinic-doctor-grid"
    >
      <DoctorCard v-for="doctor in doctors" :key="doctor.id" :doctor="doctor" />
      <template #after>
        <p class="clinic-summary-note">{{ doctorsDirectory.note }}</p>
      </template>
    </GridSection>
    <ContactBanner
      :title="doctorsDirectory.banner.title"
      :description="doctorsDirectory.banner.description"
    />
  </main>
</template>
